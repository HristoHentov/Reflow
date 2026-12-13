// Everything the UI needs from the desktop shell (Tauri) goes through this module.
import { convertFileSrc, invoke } from '@tauri-apps/api/core';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { open } from '@tauri-apps/plugin-dialog';
import { openPath } from '@tauri-apps/plugin-opener';

export const isMac = /Mac/i.test(navigator.userAgent);

// Calls a method on the C# ReflowController (running as a background program).
// Resolves to the raw JSON string it returns, shaped { Response, Error }.
export const callBackend = (method, payload = null) => invoke('reflow_call', { method, payload });

// Opens the system folder picker. Resolves to the chosen path, or null if cancelled.
export const chooseFolder = async title => {
	const result = await open({ directory: true, multiple: false, title });
	return typeof result === 'string' ? result : null;
};

// Shows a folder in Explorer / Finder / the file manager.
export const openFolder = path => openPath(path);

export const appWindow = () => getCurrentWindow();

// Frameless window: lets the custom title bar move the window.
// Ignores presses on anything clickable inside the bar.
export const dragWindow = event => {
	if (event.button !== 0 || event.target.closest('#controls, .link, button, a, input')) return;
	if (event.detail === 2) appWindow().toggleMaximize();
	else appWindow().startDragging();
};

// File previews: the window may only read files in the folder the user picked.
export const allowPreview = path => invoke('allow_preview', { path });

// A URL the window can load to show a file (image, video) from that folder.
export const previewUrl = (folder, fileName) => {
	const sep = folder.includes('\\') && !folder.includes('/') ? '\\' : '/';
	const base = folder.endsWith(sep) ? folder.slice(0, -1) : folder;
	return convertFileSrc(`${base}${sep}${fileName}`);
};
