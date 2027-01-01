# PixelRush

Nexus Games – A modern gaming platform where players can discover, explore, and enjoy exciting games.

## Run locally

PixelRush is a dependency-free static website. Open `index.html` in a browser, or start a local server:

```sh
python3 -m http.server 8000
```

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the site to GitHub Pages whenever changes are pushed to `main` (and can also be run manually). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The project owner’s Pages site will be available at `https://spencerchidozie3-sys.github.io/PixelRush/` after the first successful deployment.

## Install on Android

Open `https://spencerchidozie3-sys.github.io/PixelRush/` in Chrome on Android. Tap **Install PixelRush** if it appears, or open Chrome’s **⋮** menu and choose **Install app** (or **Add to Home screen**). The app shell is cached for repeat visits; an internet connection is needed to load game artwork.

## Android APK

The native Android wrapper lives in `android/` and loads the published PixelRush site in a secure WebView. Run `gradle assembleDebug` from that directory with Android SDK platform 36 installed to build a debug APK at `android/app/build/outputs/apk/debug/app-debug.apk`. The Android APK workflow also builds this APK and publishes it as a downloadable GitHub Actions artifact. This debug build is for testing and direct installation; a Play Store release requires a separately signed release bundle and Play Console account.
