# Guardian Drive Demo (Expo React Native)

This is a lightweight demo app you can use for stakeholder pitches. It includes:
- Parent flow: Dashboard, Live Tracking (map placeholder), Booking, Payments, Driver Profile, Ratings, Support
- Driver flow: Dashboard, Route List, Child Detail, Trip Status updates, Earnings, Incident report
- Admin (demo): Overview tiles and lists (no backend)

## Requirements
- Node.js 18+
- Expo CLI (`npm i -g expo`)

## Run
```bash
npm install
npm start
```
Then scan the QR code with Expo Go on Android/iOS, or press `w` for web.

## Notes
- This demo uses local mock data only.
- Live tracking map is a placeholder (static region).
- Payments are mocked (no real transactions).

## Build an Android APK (Recommended: EAS Build)
This project is configured with `eas.json` to produce an **APK** for demos.

### 1) Install EAS CLI
```bash
npm i -g eas-cli
```

### 2) Login to Expo
```bash
eas login
```

### 3) Configure the project (first time only)
From the project folder:
```bash
npx expo install
eas build:configure
```

### 4) Build APK (cloud build)
```bash
eas build -p android --profile preview
```

EAS will return a download link for the APK when the build finishes.

## Build APK Locally (Advanced)
Local APK builds require Android Studio + SDK + Java + Gradle.
If you want local builds, run:
```bash
npx expo prebuild -p android
cd android
./gradlew assembleRelease
```
Your APK will be at:
`android/app/build/outputs/apk/release/app-release.apk`

