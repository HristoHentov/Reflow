mod backend;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .manage(backend::Backend::new())
        .invoke_handler(tauri::generate_handler![backend::reflow_call])
        .build(tauri::generate_context!())
        .expect("error while building Reflow")
        .run(|app, event| {
            if let tauri::RunEvent::Exit = event {
                // Stop the C# file engine together with the app.
                backend::shutdown(app);
            }
        });
}
