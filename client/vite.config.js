import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const host = process.env.TAURI_DEV_HOST;

// https://v2.tauri.app/start/frontend/vite/
export default defineConfig({
	root: 'src',
	publicDir: false,
	plugins: [react()],
	resolve: {
		alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
	},
	clearScreen: false,
	server: {
		port: 3000,
		strictPort: true,
		host: host || false,
		hmr: host ? { protocol: 'ws', host, port: 3001 } : undefined,
		watch: { ignored: ['**/src-tauri/**'] },
	},
	envPrefix: ['VITE_', 'TAURI_ENV_*'],
	build: {
		outDir: '../dist',
		emptyOutDir: true,
		target: process.env.TAURI_ENV_PLATFORM === 'windows' ? 'chrome120' : 'safari16',
		minify: process.env.TAURI_ENV_DEBUG ? false : 'oxc',
		sourcemap: !!process.env.TAURI_ENV_DEBUG,
	},
});
