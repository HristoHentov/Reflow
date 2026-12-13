# Reflow

![icon](https://cloud.githubusercontent.com/assets/25285792/23055601/908c92d2-f49b-11e6-92f3-990c04dc624d.png)

Reflow helps people organise their files without needing to be technical:
rename many files at once using simple building blocks (tags), and sort files
into folders by type or by their details.

It is a desktop app for Windows, macOS and Linux, built from two parts that
both live in this repository:

| Folder | What it is | Built with |
| --- | --- | --- |
| [`backend/`](backend) | The file engine: reads folders, builds new names from tags, renames, makes backups | C# on .NET 10 |
| [`client/`](client) | The desktop app people use | JavaScript and React, packaged with Tauri (moving over from Electron) |

The app runs the .NET engine as a small helper program (a Tauri "sidecar") and
talks to it from the UI.

> **History.** This repository used to hold only links (git submodules) to
> other repositories. Their code and history now live here:
> `backend/` comes from [Reflow-Migration](https://github.com/HristoHentov/Reflow-Migration)
> (the .NET Core port) and `client/` from
> [reflow-client](https://github.com/radencode/reflow-client).
> [Reflow-API](https://github.com/HristoHentov/Reflow-API) is the original
> .NET Framework engine; it was replaced by Reflow-Migration and is not used.

## What you need

| Tool | Version | Needed for |
| --- | --- | --- |
| [.NET SDK](https://dotnet.microsoft.com/download) | 10.0 | backend, and the app's sidecar |
| [Node.js](https://nodejs.org/) | 22 LTS | client |
| [Rust](https://rustup.rs/) | stable | client (Tauri) |
| Tauri system packages | see [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) | client (Tauri) |

On Linux the Tauri packages are, on Debian or Ubuntu:

```sh
sudo apt-get install libwebkit2gtk-4.1-dev libxdo-dev libssl-dev \
  libayatana-appindicator3-dev librsvg2-dev
```

## Backend: build and test

```sh
cd backend
dotnet build Reflow.sln
dotnet test Reflow.sln
```

`backend/global.json` pins the .NET 10 SDK. The solution has:

- `src/Reflow.Core`: the public entry point, `Reflow.Core.API.ReflowController`
- `src/Reflow.Contract`, `src/Reflow.Models`, `src/Reflow.Data`: shared types, tag model and storage
- `src/Reflow.Sandbox`: a console app for trying the engine against a folder
- `tests/Reflow.Tests`: xUnit tests, which run on Windows, macOS and Linux

## Client: run and build

The client is being moved from Electron to Tauri. Once that lands in
`client/`, the steps are:

```sh
cd client
npm ci
npm run sidecar        # publishes the .NET engine into src-tauri/binaries/
npm run tauri dev      # run the app with live reload
npm run tauri build    # build an installer for this OS
```

Until then, `client/` holds the original Electron app. It needs the old
toolchain it was written for (Node 8 to 10) and the prebuilt engine DLLs in
`client/lib/`.

## Continuous integration

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every push to
`master` and every pull request, on Windows, macOS and Linux:

- **Backend**: restore, build and test with .NET 10.
- **Client (Tauri)**: installs .NET, Node and Rust, builds the sidecar, then
  the app. This job switches on by itself once `client/src-tauri/` exists.

## License

[MIT](LICENSE)
