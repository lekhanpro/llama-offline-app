# Llama Offline App

An Expo (React Native) app that aims to be a private AI assistant running
entirely on your phone.

**Status: preview.** The welcome, setup guide and model selection screens work.
Downloading a model and chatting with it are not implemented yet, so picking a
model only marks it as selected until the app is closed.

## Run it

You need Node.js 22.13+, 24.3+ or 26+.

```sh
npm ci
npm start
```

From there, open the app in Expo Go (SDK 58) on a phone, or press `w` for the
browser. `npm run android`, `npm run ios` and `npm run web` start on one
platform directly; Android and iOS need an emulator, simulator or connected
device.

In development, the 🔧 button opens a menu that jumps to any screen. Release
builds do not include it.

## Check it

```sh
npm run lint
npm test
npx expo export --platform all   # bundles Android, iOS and web into dist/
```

`.github/workflows/ci.yml` runs the same three checks on pull requests and on
pushes to `main`.

## Build an APK

The "Build Android APK" workflow runs on pushes to `main` and on demand, and
uploads `app-release.apk` as an artifact. To build it yourself with JDK 17 and
the Android SDK installed:

```sh
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
```

Prebuild also rewrites the `android` and `ios` scripts in `package.json`; discard that
change unless you want to keep the generated native projects.

The APK is signed with the debug key from the generated project. It is fine for
testing, but not for Google Play.

## Code

| Path | What it holds |
| --- | --- |
| `App.js` | Screen list, navigation, Android back button, dev menu |
| `screens/` | One file per screen; models are listed in `ModelSelectScreen.js` |
| `components/Button.js` | Button shared by the welcome and setup screens |
| `__tests__/` | Tests for the navigation flow and model selection |
