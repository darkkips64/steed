# Builds a signed ARM64 Android APK on Windows without requiring Developer Mode
# for symlinks (which `tauri android build` needs on this machine).
param(
  [string] $Keystore = "$env:USERPROFILE\.android\steed-release.jks",
  [string] $StorePass = 'steed1234',
  [string] $KeyAlias = 'steed'
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:NDK_HOME = "$env:ANDROID_HOME\ndk\27.2.12479018"

Push-Location $root
try {
  Write-Host '1/5 Building frontend...'
  npm run build

  Write-Host '2/5 Cross-compiling Rust for aarch64-linux-android...'
  cargo build --manifest-path src-tauri\Cargo.toml --target aarch64-linux-android --features tauri/custom-protocol --lib --release

  Write-Host '3/5 Copying native library into the Android project...'
  $jni = 'src-tauri\gen\android\app\src\main\jniLibs\arm64-v8a'
  New-Item -ItemType Directory -Force $jni | Out-Null
  Copy-Item 'src-tauri\target\aarch64-linux-android\release\libsteed_lib.so' "$jni\libsteed_lib.so" -Force

  # Tauri's Gradle task normally re-invokes the CLI and symlinks the .so.
  # On Windows without Developer Mode we disable that task and use the copy above.
  $init = Join-Path $env:TEMP 'steed-noop-rust.gradle'
  @'
allprojects {
  tasks.matching { it.name.startsWith('rustBuild') }.all { enabled = false }
}
'@ | Set-Content $init -Force

  Write-Host '4/5 Assembling the ARM64 release APK...'
  Push-Location 'src-tauri\gen\android'
  .\gradlew.bat assembleArm64Release --init-script $init --no-daemon --no-configuration-cache
  Pop-Location

  Write-Host '5/5 Signing the APK...'
  $unsigned = 'src-tauri\gen\android\app\build\outputs\apk\arm64\release\app-arm64-release-unsigned.apk'
  New-Item -ItemType Directory -Force 'dist-android' | Out-Null
  $out = 'dist-android\steed-arm64-release.apk'
  $apksigner = "$env:ANDROID_HOME\build-tools\36.0.0\apksigner.bat"

  if (Test-Path $Keystore) {
    # apksigner on Java 25 writes harmless warnings to stderr; do not let
    # PowerShell's native-command error handling abort the script for those.
    $previous = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    & $apksigner sign --ks $Keystore --ks-key-alias $KeyAlias --ks-pass "pass:$StorePass" --key-pass "pass:$StorePass" --out $out $unsigned 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "apksigner failed with exit code $LASTEXITCODE" }
    & $apksigner verify $out 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "apksigner verification failed with exit code $LASTEXITCODE" }
    $ErrorActionPreference = $previous
  } else {
    Copy-Item $unsigned $out -Force
    Write-Warning 'Keystore not found; the APK is unsigned.'
  }

  Write-Host "APK ready: $((Resolve-Path $out))"
} finally {
  Pop-Location
}
