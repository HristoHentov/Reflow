// Publishes Reflow.Host (self-contained, single file) as the Tauri sidecar:
//   src-tauri/binaries/reflow-host-<rust target triple>[.exe]
// Backend source: REFLOW_BACKEND_SRC, or ../backend (monorepo layout: client/ and backend/).
// Target: TAURI_ENV_TARGET_TRIPLE (set by `tauri build --target`), else the host triple from rustc.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(process.env.REFLOW_BACKEND_SRC ?? join(root, '..', 'backend'));
const project = join(src, 'src', 'Reflow.Host', 'Reflow.Host.csproj');
if (!existsSync(project)) {
	console.error(`Reflow.Host not found at ${project}. Set REFLOW_BACKEND_SRC to the backend folder.`);
	process.exit(1);
}

const triple =
	process.env.TAURI_ENV_TARGET_TRIPLE ??
	/host: (\S+)/.exec(execFileSync('rustc', ['-vV'], { encoding: 'utf8' }))[1];

// Rust target triple -> .NET runtime identifier
const rids = {
	'x86_64-pc-windows-msvc': 'win-x64',
	'aarch64-pc-windows-msvc': 'win-arm64',
	'x86_64-apple-darwin': 'osx-x64',
	'aarch64-apple-darwin': 'osx-arm64',
	'x86_64-unknown-linux-gnu': 'linux-x64',
	'aarch64-unknown-linux-gnu': 'linux-arm64',
};
const rid = rids[triple];
if (!rid) {
	console.error(`No .NET runtime identifier known for ${triple}`);
	process.exit(1);
}

const exe = triple.includes('windows') ? '.exe' : '';
const out = mkdtempSync(join(tmpdir(), 'reflow-host-'));
try {
	execFileSync(
		'dotnet',
		['publish', project, '-c', 'Release', '-r', rid, '--self-contained', 'true',
			'-p:PublishSingleFile=true', '-p:IncludeNativeLibrariesForSelfExtract=true', '-p:DebugType=none', '-o', out],
		{ stdio: 'inherit' },
	);
	const binDir = join(root, 'src-tauri', 'binaries');
	mkdirSync(binDir, { recursive: true });
	const target = join(binDir, `reflow-host-${triple}${exe}`);
	copyFileSync(join(out, `Reflow.Host${exe}`), target);
	console.log(`Sidecar ready: ${target}`);
} finally {
	rmSync(out, { recursive: true, force: true });
}
