<div align="center">

<img src="client/src-tauri/icons/128x128@2x.png" width="112" alt="Reflow logo" />

# Reflow

### Rename hundreds of files at once, without writing a single command.

A friendly desktop app for bulk renaming. Snap together a name from simple building blocks,<br/>
see every new name before anything changes, and keep a backup if you want one.

[![Windows](https://img.shields.io/badge/Windows-0078D6?style=flat-square&logo=windows&logoColor=white)](#-install)
[![macOS](https://img.shields.io/badge/macOS-000000?style=flat-square&logo=apple&logoColor=white)](#-install)
[![Linux](https://img.shields.io/badge/Linux-FCC624?style=flat-square&logo=linux&logoColor=black)](#-install)
[![Tauri 2](https://img.shields.io/badge/Tauri_2-24C8DB?style=flat-square&logo=tauri&logoColor=white)](https://tauri.app)
[![React 19](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![.NET 10](https://img.shields.io/badge/.NET_10-512BD4?style=flat-square&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com)
[![CI](https://img.shields.io/github/actions/workflow/status/HristoHentov/Reflow/ci.yml?branch=master&style=flat-square&label=CI)](https://github.com/HristoHentov/Reflow/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-555?style=flat-square)](LICENSE)

[**Features**](#-features) · [**Install**](#-install) · [**Usage**](#-usage) · [**Development**](#-development) · [**History**](#-history)

<br/>

<img src="docs/screenshots/configure.png" alt="Reflow: rules and a preview of the picked file on the left, every file with its new name in the middle, and the new name built as a chain of rules on the right" width="900" />

</div>

---

## Why Reflow?

Renaming a folder full of photos, scans or downloads by hand is slow, and the usual shortcuts are scripts and
command lines that most people never want to touch. Reflow gives you a window instead:

- 🧱 **Build a name from blocks.** Add a counter, keep part of the original name, add your own text, swap words.
  Drag the blocks into the order you want, and see them as a connected chain.
- 👀 **See it before it happens.** Every file shows its new name live as you change the blocks. Nothing is renamed
  until you press the button.
- 🛟 **Safe by default.** Make a backup copy first, and pick what happens when a new name is already taken.
- 🔒 **Entirely local.** No account, no server, no upload. Your files never leave your computer.

## ✨ Features

### 🧱 Naming blocks (tags)

| Block | What it does |
|---|---|
| **Original name** | Keeps the file's current name, or part of it |
| **Text** | Adds your own fixed text, such as `Holiday-` |
| **Number** | Numbers the files: start value, step, and optional leading zeros (`001`, `002`, …) |
| **Find & Replace** | Swaps one piece of text for another, optionally whole words only |
| **Random** | Adds a random number or letters in a range you choose |

### 🛟 When a name is already taken

Choose per run whether Reflow should **skip** the file, **replace** the existing one, **keep both**, or **move the
original** to another folder. Turn on **backup** to copy every file to a folder of your choice before renaming.

### 🧭 Coming next

Sorting files into folders by type or by their details (date taken, size, and so on) is the next big piece of the
plan.

## 📦 Install

There are no prebuilt downloads yet, so Reflow builds from source. You need **[Rust](https://rustup.rs)** (stable),
**[Node.js](https://nodejs.org) 22.12+** and the **[.NET 10 SDK](https://dotnet.microsoft.com/download)**, plus the
platform pieces below.

```sh
git clone https://github.com/HristoHentov/Reflow.git
cd Reflow/client
npm ci
npm run sidecar    # builds the .NET engine for this computer
npm run build      # builds the app and an installer
```

The installer ends up in `client/src-tauri/target/release/bundle/`.

<details open>
<summary><b>🪟 Windows</b></summary>
<br/>

Prerequisites:
- Rust with the **MSVC** toolchain (the rustup default).
- [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with the **Desktop
  development with C++** workload.
- WebView2 Runtime. It comes with Windows 11 and current Windows 10.

</details>

<details>
<summary><b>🍎 macOS</b></summary>
<br/>

Prerequisites:
- Xcode Command Line Tools (`xcode-select --install`).
- Rust, Node.js and the .NET 10 SDK.

</details>

<details>
<summary><b>🐧 Linux</b></summary>
<br/>

Prerequisites: Rust, Node.js, the .NET 10 SDK and the WebKitGTK development packages. On Debian or Ubuntu:

```sh
sudo apt install libwebkit2gtk-4.1-dev libxdo-dev libssl-dev \
  libayatana-appindicator3-dev librsvg2-dev build-essential
```

</details>

> [!TIP]
> Full platform notes are in the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) guide.

## 🚀 Usage

1. **Choose a folder.** Reflow lists every file in it.
2. **Build the new name.** Click rules on the left to add them. They join up on the right as a chain, in order:
   click one to change its settings, drag it or use the arrows to reorder, and remove it with ×. Every file's new
   name updates as you go. Click a file to preview it on the left.
3. **Pick the options.** Keep a backup copy or not, and what to do when a new name is already taken.
4. **Rename.** A progress bar shows how far it has got, then **Show files** opens the folder.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/browse.png" alt="Step 1: choose a folder" /><br/><sub><b>1.</b> Choose a folder</sub></td>
    <td width="50%"><img src="docs/screenshots/configure.png" alt="Step 2: build the new name from rules" /><br/><sub><b>2.</b> Build the new name and check every file</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/options.png" alt="Step 3: options" /><br/><sub><b>3.</b> Check the options</sub></td>
    <td width="50%"><img src="docs/screenshots/done.png" alt="Step 4: done" /><br/><sub><b>4.</b> Rename, then open the folder</sub></td>
  </tr>
</table>

## 🛠 Development

```sh
cd client
npm install
npm run sidecar     # publish the .NET engine into src-tauri/binaries/
npm run dev         # the desktop app with hot reload
npm run dev:web     # the UI alone in a normal browser, for styling work
npm run lint
```

The engine has its own solution and tests:

```sh
cd backend
dotnet build Reflow.sln
dotnet test Reflow.sln
```

<details>
<summary><b>How it's built</b></summary>
<br/>

```mermaid
flowchart LR
    UI["React UI<br/>client/src"] -- "invoke('reflow_call')" --> Shell["Rust shell<br/>client/src-tauri"]
    Shell -- "JSON lines over stdin/stdout" --> Host["Reflow.Host (.NET 10)<br/>backend/src/Reflow.Host"]
    Host --> Core["Reflow.Core<br/>renaming engine"]
```

| Layer | What |
|---|---|
| Desktop shell | [Tauri 2](https://tauri.app) (WebView2, WKWebView, WebKitGTK) |
| Frontend | React 19 + Redux, built with [Vite](https://vite.dev) |
| Engine | C# on .NET 10: `Reflow.Core` (renaming), `Reflow.Models` (blocks), `Reflow.Data` (storage), run as a Tauri sidecar by `Reflow.Host` |
| Tests | xUnit in `backend/tests`, run on Windows, macOS and Linux by [CI](.github/workflows/ci.yml) |

| Folder | What's in it |
|---|---|
| [`client/`](client) | The desktop app. See [`client/README.md`](client/README.md) for how the UI, shell and engine talk. |
| [`backend/`](backend) | The .NET engine, the sidecar host, a sandbox console app and the tests. `global.json` pins the SDK. |
| [`.github/workflows/`](.github/workflows) | CI: builds and tests the engine, and builds the app, on all three OSes. |

</details>

## 📜 History

Reflow started in 2017 as a C# and Electron project by Hristo Hentov and Teddy Radenkov. Its code used to live in
several repositories, and all of it, with its history, now lives here:

- `backend/` came from [Reflow-Migration](https://github.com/HristoHentov/Reflow-Migration), the .NET Core port.
- `client/` came from [reflow-client](https://github.com/radencode/reflow-client), the original Electron app, now
  rebuilt on Tauri.
- [Reflow-API](https://github.com/HristoHentov/Reflow-API) is the original .NET Framework engine. It was replaced by
  Reflow-Migration and is no longer used.

## 📄 License

Reflow is released under the [MIT License](LICENSE).

<div align="center">
<br/>
<sub>Built for everyone with a Downloads folder.</sub>
</div>
