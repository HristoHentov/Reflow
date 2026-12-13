//! Bridge to Reflow.Host, the .NET 10 sidecar that wraps Reflow.Core.
//!
//! Wire format: one UTF-8 JSON object per line over the sidecar's stdin/stdout.
//!   -> {"id": 1, "method": "GetTags", "params": "<json string>" | null}
//!   <- {"ready": true, "version": "..."}                        once, at start
//!   <- {"id": 1, "result": {"Response": ..., "Error": ...}}     or {"id": 1, "error": "message"}
//! The host logs to stderr, so stdout carries protocol lines only.
//!
//! The sidecar starts on the first call and is restarted on the next call if it dies.
//! Only Rust spawns it: the webview needs no shell permissions, just the `reflow_call` command.

use std::collections::HashMap;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};

use serde_json::{json, Value};
use tauri::{AppHandle, Manager, Runtime, State};
use tauri_plugin_shell::process::{CommandChild, CommandEvent};
use tauri_plugin_shell::ShellExt;
use tokio::sync::oneshot;

/// The ReflowController endpoints the UI may call.
pub const METHODS: &[&str] = &[
    "GetFilesInDirectory",
    "GetFilesCount",
    "GetFiles",
    "SyncFiles",
    "GetTags",
    "UpdateTagsStructure",
    "UpdateTagsData",
    "AddTag",
    "RenameFiles",
    "GetProgress",
];

const SIDECAR: &str = "reflow-host";

type Reply = Result<Value, String>;
type Pending = Arc<Mutex<HashMap<u64, oneshot::Sender<Reply>>>>;

struct Running {
    child: CommandChild,
    pending: Pending,
    generation: u64,
}

pub struct Backend {
    running: Mutex<Option<Running>>,
    next_id: AtomicU64,
    generation: AtomicU64,
}

impl Default for Backend {
    fn default() -> Self {
        Self::new()
    }
}

impl Backend {
    pub fn new() -> Self {
        Self {
            running: Mutex::new(None),
            next_id: AtomicU64::new(1),
            generation: AtomicU64::new(0),
        }
    }

    /// Sends one request and waits for its reply. Returns the raw `{Response, Error}` JSON text.
    pub async fn call<R: Runtime>(
        &self,
        app: &AppHandle<R>,
        method: &str,
        payload: Option<String>,
    ) -> Result<String, String> {
        if !METHODS.contains(&method) {
            return Err(format!("Unknown backend method: {method}"));
        }

        let id = self.next_id.fetch_add(1, Ordering::Relaxed);
        let (tx, rx) = oneshot::channel();
        {
            let mut guard = self.running.lock().unwrap();
            if guard.is_none() {
                *guard = Some(self.spawn(app)?);
            }
            let running = guard.as_mut().unwrap();
            running.pending.lock().unwrap().insert(id, tx);

            let mut line = json!({ "id": id, "method": method, "params": payload }).to_string();
            line.push('\n');
            if let Err(e) = running.child.write(line.as_bytes()) {
                // The pipe is broken: drop this process so the next call starts a fresh one.
                let dead = guard.take().unwrap();
                fail_all(&dead.pending, "Reflow backend is not running");
                let _ = dead.child.kill();
                return Err(format!("Could not reach the Reflow backend: {e}"));
            }
        }

        match rx.await {
            Ok(Ok(result)) => Ok(result.to_string()),
            Ok(Err(message)) => Err(message),
            Err(_) => Err("Reflow backend stopped before answering".into()),
        }
    }

    fn spawn<R: Runtime>(&self, app: &AppHandle<R>) -> Result<Running, String> {
        // Reflow.Core keeps relative files (e.g. reflow.db) in its working directory.
        let work_dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
        std::fs::create_dir_all(&work_dir).map_err(|e| e.to_string())?;

        let (mut events, child) = app
            .shell()
            .sidecar(SIDECAR)
            .map_err(|e| format!("Reflow backend not found: {e}"))?
            .current_dir(work_dir)
            .spawn()
            .map_err(|e| format!("Could not start the Reflow backend: {e}"))?;

        let generation = self.generation.fetch_add(1, Ordering::Relaxed) + 1;
        let pending: Pending = Arc::default();
        let routes = pending.clone();
        let app = app.clone();

        tauri::async_runtime::spawn(async move {
            while let Some(event) = events.recv().await {
                match event {
                    CommandEvent::Stdout(line) => route(&routes, &line),
                    CommandEvent::Stderr(line) => {
                        eprintln!("[reflow-host] {}", String::from_utf8_lossy(&line).trim_end())
                    }
                    CommandEvent::Terminated(status) => {
                        eprintln!("[reflow-host] exited: code {:?}, signal {:?}", status.code, status.signal);
                        break;
                    }
                    CommandEvent::Error(e) => eprintln!("[reflow-host] error: {e}"),
                    _ => {}
                }
            }
            fail_all(&routes, "Reflow backend stopped before answering");
            // Forget this process unless a newer one already replaced it.
            if let Some(backend) = app.try_state::<Backend>() {
                let mut guard = backend.running.lock().unwrap();
                if guard.as_ref().is_some_and(|r| r.generation == generation) {
                    *guard = None;
                }
            }
        });

        Ok(Running { child, pending, generation })
    }

    /// Stops the sidecar. Called on app exit; safe to call more than once.
    pub fn stop(&self) {
        if let Some(running) = self.running.lock().unwrap().take() {
            fail_all(&running.pending, "Reflow is shutting down");
            let _ = running.child.kill();
        }
    }
}

fn route(pending: &Pending, line: &[u8]) {
    let Ok(message) = serde_json::from_slice::<Value>(line) else {
        eprintln!("[reflow-host] unexpected output: {}", String::from_utf8_lossy(line));
        return;
    };
    if message.get("ready").is_some() {
        return;
    }
    let Some(id) = message.get("id").and_then(Value::as_u64) else {
        if let Some(error) = message.get("error") {
            eprintln!("[reflow-host] {error}");
        }
        return;
    };
    let Some(reply) = pending.lock().unwrap().remove(&id) else {
        return;
    };
    let outcome = match message.get("error") {
        Some(error) => Err(error.as_str().map_or_else(|| error.to_string(), str::to_owned)),
        None => Ok(message.get("result").cloned().unwrap_or(Value::Null)),
    };
    let _ = reply.send(outcome);
}

fn fail_all(pending: &Pending, reason: &str) {
    for (_, reply) in pending.lock().unwrap().drain() {
        let _ = reply.send(Err(reason.to_owned()));
    }
}

/// Calls a ReflowController method. `payload` is a JSON string (or null) and is passed through as-is.
/// Resolves to the raw `{Response, Error}` JSON text the UI already parses.
#[tauri::command]
pub async fn reflow_call<R: Runtime>(
    app: AppHandle<R>,
    backend: State<'_, Backend>,
    method: String,
    payload: Option<String>,
) -> Result<String, String> {
    backend.call(&app, &method, payload).await
}

/// Stops the sidecar; call from `RunEvent::Exit`.
pub fn shutdown<R: Runtime>(app: &AppHandle<R>) {
    if let Some(backend) = app.try_state::<Backend>() {
        backend.stop();
    }
}
