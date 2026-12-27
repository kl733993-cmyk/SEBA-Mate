# ExamHorizon — Android Studio project

This project wraps the existing ExamHorizon web app in a local WebView. The original dashboard HTML, standalone Science 2026 PYQ page and profile image are bundled under `app/src/main/assets/www/`; the PYQ remains a separate HTML file and its relative link is preserved.

## Open and build
1. Open this `android/` folder in Android Studio (this is the standalone Android Studio project).
2. Install Android SDK Platform 36 and JDK 17 if prompted.
3. Allow Gradle sync, then choose **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
4. APK output: `app/build/outputs/apk/debug/app-debug.apk`.

## AdMob
- Debug uses Google's sample App ID and sample banner unit ID. This prevents development traffic on the live ad unit.
- Release uses the AdMob App ID and banner unit ID supplied by the project owner.
- Never click your own live ads. Before publishing, complete AdMob app readiness, privacy disclosures/consent (including a suitable UMP flow where required), store listing and policy checks. Ad serving is not guaranteed just because IDs are present.

## Offline limitation
The HTML files are bundled locally, but the current website references Tailwind CDN, Google Fonts and Lucide CDN. Those visual dependencies still need an internet connection. Bundle those dependencies locally for a fully offline visual experience. The dashboard's localStorage data stays on-device in WebView.

## Details
- App label: ExamHorizon | Application ID: `com.examhorizon.app`
- Version 1.0.0 | Min SDK 24 | Target SDK 35
- Kotlin 2.4.0 | Android Gradle Plugin 8.9.1 | Java 17
- Google Mobile Ads SDK (Legacy) 25.6.0
