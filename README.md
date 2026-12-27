# ExamHorizon — Standalone Android Studio Project

This is an independent Android application project. GitHub was used only as the source from which the existing ExamHorizon design, content and assets were collected. **The installed app does not connect to GitHub** and contains no GitHub API, repository URL, Git client, or live repository fetch.

## What is included
- Existing ExamHorizon dashboard UI and its local JavaScript functionality.
- Science 2026 PYQ as a separate local HTML page, with its existing relative navigation preserved.
- Profile image and app icon bundled inside the project.
- Local WebView storage (`localStorage`) for the dashboard's saved progress/data on that device.
- Android back navigation and external-link handling.

## Open in Android Studio
1. Extract this ZIP.
2. In Android Studio choose **Open** and select the `android` folder.
3. Use JDK 17 and install Android SDK Platform 36 if Android Studio asks.
4. Wait for Gradle Sync, then choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
5. Debug APK output: `app/build/outputs/apk/debug/app-debug.apk`.

## Layout / overlap handling
The native Android root applies status-bar, display-cutout and navigation-bar insets before laying out the WebView and ad container. The WebView takes the remaining height; the banner has a separate native row below it. The HTML's fixed bottom navigation is contained inside the WebView viewport, with content bottom padding reserved for it. This prevents the banner, system bars and app navigation from occupying the same layout space.

## Network and offline behaviour
- App content pages, profile image and PYQ HTML are bundled locally; they are not fetched from GitHub.
- The current website uses Tailwind CDN, Google Fonts and Lucide CDN, so those visual libraries need internet access on first/normal load. They are **not yet bundled locally**.
- AdMob requires internet and may not always return an ad. The app's local study data is stored on-device in WebView local storage.

## AdMob
- Debug builds use Google's official sample App ID and banner unit ID.
- Release builds use the AdMob IDs supplied for this project.
- Never click your own ads. Before public release, complete the required privacy/consent and AdMob policy checks.

## Project details
- App label: ExamHorizon
- Application ID: `com.examhorizon.app`
- Version: 1.0.0
- Minimum SDK: 24 | Target SDK: 35 | Compile SDK: 36
- Java: 17 | Android Gradle Plugin: 8.9.1
