# Builds a signed universal Android APK (all common ABIs) on Windows without
# requiring Developer Mode for symlinks (which `tauri android build` needs).
param(
  [string] $Keystore = "$env:USERPROFILE\.android\steed-release.jks",
  [string] $StorePass = 'steed1234',
  [string] $KeyAlias = 'steed'
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:NDK_HOME = "$env:ANDROID_HOME\ndk\27.2.12479018"

# Tauri CLI sets up the NDK linker environment. It exits non-zero on Windows
# when creating the jniLibs symlink, but the Rust library is built before that.
$targets = [ordered]@{
  'aarch64' = 'arm64-v8a'
  'armv7'   = 'armeabi-v7a'
  'i686'    = 'x86'
  'x86_64'  = 'x86_64'
}

Push-Location $root
try {
  Write-Host '1/5 Building native libraries for all Android ABIs...'
  foreach ($target in $targets.Keys) {
    Write-Host "  - $target"
    & npx tauri android build --target $target --apk 2>&1 | Out-Null
  }

  Write-Host '2/5 Copying native libraries into the Android project...'
  $targetTriples = @{
    'aarch64' = 'aarch64-linux-android'
    'armv7'   = 'armv7-linux-androideabi'
    'i686'    = 'i686-linux-android'
    'x86_64'  = 'x86_64-linux-android'
  }
  foreach ($target in $targets.Keys) {
    $abi = $targets[$target]
    $jni = "src-tauri\gen\android\app\src\main\jniLibs\$abi"
    New-Item -ItemType Directory -Force $jni | Out-Null
    $source = "src-tauri\target\$($targetTriples[$target])\release\libsteed_lib.so"
    if (-not (Test-Path $source)) { throw "Missing compiled library: $source" }
    Copy-Item $source "$jni\libsteed_lib.so" -Force
  }

  # Disable Tauri's Gradle rustBuild task; the libraries are already copied.
  $init = Join-Path $env:TEMP 'steed-noop-rust.gradle'
  @'
allprojects {
  tasks.matching { it.name.startsWith('rustBuild') }.all { enabled = false }
}
'@ | Set-Content $init -Force

  Write-Host '3/5 Assembling the universal release APK...'
  Push-Location 'src-tauri\gen\android'
  .\gradlew.bat assembleUniversalRelease --init-script $init --no-daemon --no-configuration-cache
  Pop-Location

  Write-Host '4/5 Preparing output file...'
  $unsigned = 'src-tauri\gen\android\app\build\outputs\apk\universal\release\app-universal-release-unsigned.apk'
  New-Item -ItemType Directory -Force 'dist-android' | Out-Null
  $out = 'dist-android\steed-universal-release.apk'

  Write-Host '5/5 Signing the APK...'
  $apksigner = "$env:ANDROID_HOME\build-tools\36.0.0\apksigner.bat"
  if (Test-Path $Keystore) {
    # apksigner on Java 25 writes harmless warnings to stderr.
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
