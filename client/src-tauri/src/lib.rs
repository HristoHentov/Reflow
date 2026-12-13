mod backend;

use tauri::Manager;

/// Lets the window show previews of the files in the folder the user picked
/// (and only that folder, not its subfolders). The scope starts empty.
#[tauri::command]
fn allow_preview(app: tauri::AppHandle, path: String) -> Result<(), String> {
    app.asset_protocol_scope()
        .allow_directory(&path, false)
        .map_err(|e| e.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .manage(backend::Backend::new())
        .invoke_handler(tauri::generate_handler![backend::reflow_call, allow_preview])
        .build(tauri::generate_context!())
        .expect("error while building Reflow")
        .run(|app, event| {
            if let tauri::RunEvent::Exit = event {
                // Stop the C# file engine together with the app.
                backend::shutdown(app);
            }
        });
}
