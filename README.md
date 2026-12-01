# Steed — Daily Focus Guide

A small, distraction-free Tauri v2 desktop app that answers one question: **"What am I supposed to learn and revise today?"** for 1–11 December 2026.

## Features

- **Today's Mission** — the primary focus, secondary prep, and exam alerts for the selected day, with interactive checkboxes and a daily progress bar.
- **Live exam countdown** — always points to the next paper (Dec 3, Dec 7 ×2, Dec 8, Dec 9, Dec 11), ticking every second.
- **Roadmap** — all eleven days at a glance; click a day to preview it in the hero view.
- **Syllabus checklist** — pre-populated chapters for Mathematics 9709 (P1 & P5), Physics 9702, and Computer Science 9618 (P1 & P2). Click a chapter to cycle Pending → In progress → Completed.
- **Local persistence** — task completion, chapter status, and per-day notes are saved to a `study-data.json` file in the OS app-data directory via Rust commands. Nothing leaves the device.

Opening the app before 1 December shows a preview of Dec 1; the date picker and ‹ / › controls let you jump to any day in the window.

## Download

- **Website:** https://darkkips64.github.io/steed/
- **Android (universal APK):** https://github.com/darkkips64/steed/releases/download/v0.1.1/steed-universal-release.apk
- **Windows installer:** https://github.com/darkkips64/steed/releases/download/v0.1.1/Steed_0.1.1_x64-setup.exe
- **Checksums:** https://github.com/darkkips64/steed/releases/download/v0.1.1/SHA256SUMS.txt

## Requirements

- Node.js 20+ and npm
- Rust (stable) with the MSVC C++ build tools on Windows
- WebView2 runtime (preinstalled on Windows 11; otherwise install the Evergreen runtime from Microsoft)

## Development

```bash
npm install
npm run tauri dev
```

Frontend only (in a browser, IPC commands will not resolve):

```bash
npm run dev
```

Production executable:

```bash
npm run tauri build
```

The executable is written to `src-tauri/target/release/`.

> On this machine, `static.crates.io` is unreachable but the local cargo cache is populated. If a dependency fetch fails, prefix commands with `CARGO_NET_OFFLINE=true` (or use `cargo check --offline` / `cargo test --offline` in `src-tauri/`).

## Android

The Android app reuses the same Rust commands, schedule data, and React UI as the desktop build.

### Prerequisites

- Android SDK with Platform 34+, build-tools, NDK 27, and commandline-tools
- `ANDROID_HOME` pointing at the SDK and `NDK_HOME` pointing at the installed NDK
- Rust Android targets:
  ```bash
  rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
  ```
- JDK 17–21 (Java 25 can be rejected by older Gradle versions)

### Build

The generated Android Studio project lives in `src-tauri/gen/android/` (created with `npx tauri android init`).

On Windows, `npx tauri android build` tries to symlink the compiled Rust library into the Gradle project. That requires Developer Mode; if it is off, use the included script instead — it copies the library and assembles/signs the APK directly:

```powershell
.\scripts\build-android.ps1
```

The signed, installable ARM64 APK is written to `dist-android/steed-arm64-release.apk`. It contains `lib/arm64-v8a/libsteed_lib.so` and the frontend compiled into the Rust library.

With Developer Mode enabled, the standard flow also works:

```powershell
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:NDK_HOME = "$env:ANDROID_HOME\ndk\27.2.12479018"
npx tauri android build --target aarch64 --apk
```

Install on a phone with USB debugging enabled:

```powershell
& "$env:ANDROID_HOME\platform-tools\adb.exe" install -r .\dist-android\steed-arm64-release.apk
```

The build script signs with `%USERPROFILE%\.android\steed-release.jks` (self-signed, alias `steed`, password `steed1234`). Generate your own keystore before publishing:

```powershell
& "$env:JAVA_HOME\bin\keytool.exe" -genkeypair -v -keystore "$env:USERPROFILE\.android\my-release.jks" -alias mykey -keyalg RSA -keysize 2048 -validity 10000
.\scripts\build-android.ps1 -Keystore "$env:USERPROFILE\.android\my-release.jks" -KeyAlias mykey -StorePass '<your password>'
```

For live development with a connected device or emulator, run `npx tauri android dev` (also requires Developer Mode on Windows).

## Where things live

| File | Purpose |
| --- | --- |
| `src-tauri/src/schedule.rs` | Master Dec 1–11 plan and `get_todays_plan` data |
| `src-tauri/src/syllabus.rs` | Pre-populated chapter checklists |
| `src-tauri/src/exams.rs` | Exam dates/times used by the countdown |
| `src-tauri/src/lib.rs` | Tauri commands and app setup |
| `src-tauri/src/storage.rs` | JSON load/save in the app-data directory |
| `src/App.tsx` | Frontend state coordination |
| `src/components/` | Hero, countdown, roadmap, and syllabus views |

To change an exam time, edit `starts_at` in `src-tauri/src/exams.rs`. Times are local wall-clock times.
