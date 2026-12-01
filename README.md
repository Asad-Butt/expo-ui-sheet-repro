# @expo/ui BottomSheet: repro app

A minimal Expo app that reproduces four limitations of the community `BottomSheet` in
[`@expo/ui`](https://docs.expo.dev/versions/latest/sdk/ui/). It runs on the **canary** release, so
the results reflect Expo's `main` branch and not an older SDK.

<p align="center">
  <img src="media/ios-home.png" width="260" alt="Repro app home screen on iOS" />
  &nbsp;&nbsp;
  <img src="media/android-home.png" width="260" alt="Repro app home screen on Android" />
</p>

| # | Problem | Platform | Demo |
|---|---|---|---|
| 1 | [Scrim colour can't be set](#1-scrim-colour) | iOS, Android | [`ScrimDemo.tsx`](src/demos/ScrimDemo.tsx) |
| 2 | [Corner radius can't be set](#2-corner-radius) | Android | [`CornersDemo.tsx`](src/demos/CornersDemo.tsx) |
| 3 | [Keyboard covers the focused field](#3-keyboard-covers-the-focused-field) | Android | [`KeyboardDemo.tsx`](src/demos/KeyboardDemo.tsx) |
| 4 | [Height change jumps instead of animating](#4-height-change-jumps-instead-of-animating) | iOS | [`HeightDemo.tsx`](src/demos/HeightDemo.tsx) |

Each demo is one self-contained file. The rest of the app (`App.tsx`, `src/ui.tsx`,
`src/theme.ts`) is only the home screen and shared styling.

## Run it

```sh
npm install
npx expo run:ios       # or: npx expo run:android
```

Tested with:

| | Version |
|---|---|
| `expo` | `59.0.0-canary-20261127212423-7d73b0a` |
| `@expo/ui` | `59.0.0-canary-20261127212423-7d73b0a` |
| `react-native` | `0.89.0-rc.3` |
| iOS | iPhone 18 Pro simulator, iOS 27.2 (Xcode 27.2) |
| Android | Emulator, API 35 |

`npx expo-doctor`: 20/20 checks passed.

---

## 1. Scrim colour

**Platforms:** iOS, Android · **Demo:** [`src/demos/ScrimDemo.tsx`](src/demos/ScrimDemo.tsx)

The colour of the dim behind the sheet can't be changed.

- **iOS:** there is no prop or SwiftUI modifier for the sheet's dimming colour.
- **Android:** Jetpack Compose `ModalBottomSheet` already has `scrimColor`, but the community
  `BottomSheet` doesn't pass one through, and `backdropComponent` has no effect on native.

**Expected:** a way to set it, for example `<BottomSheet scrimColor="rgba(0, 0, 0, 0.7)" />`.

<p align="center">
  <img src="media/ios-scrim.png" width="260" alt="iOS: sheet with the default dim" />
  &nbsp;&nbsp;
  <img src="media/android-scrim.png" width="260" alt="Android: sheet with the default scrim" />
</p>

## 2. Corner radius

**Platform:** Android · **Demo:** [`src/demos/CornersDemo.tsx`](src/demos/CornersDemo.tsx)

The demo asks for 32 dp top corners through `backgroundStyle`, and on iOS through
`presentationCornerRadius(32)`.

- **iOS:** works, through the `presentationCornerRadius` modifier.
- **Android:** the sheet always has Material3's default shape. `ModalBottomSheet` has no shape
  or radius prop, and the radius in `backgroundStyle` is ignored.

**Expected:** 32 dp top corners on Android too.

<p align="center">
  <img src="media/ios-corners.png" width="260" alt="iOS: 32 pt corners via presentationCornerRadius" />
  &nbsp;&nbsp;
  <img src="media/android-corners.png" width="260" alt="Android: default Material3 corners" />
</p>

## 3. Keyboard covers the focused field

**Platform:** Android · **Demo:** [`src/demos/KeyboardDemo.tsx`](src/demos/KeyboardDemo.tsx)

A form in a `ScrollView` inside the sheet. Tapping **Notes**, the last field, opens the keyboard
over it. Notes and the Save button below it stay hidden and can't be scrolled into view. The
`contentWindowInsets` docs say the default insets pad the content clear of the keyboard.

**Expected:** Notes stays above the keyboard, and Save can be reached by scrolling.

<p align="center">
  <img src="media/android-keyboard.gif" width="300" alt="Android: keyboard opens over the focused Notes field" />
</p>

Steps: open **Keyboard over focused field**, then tap **Notes**.
Full recording: [`media/android-keyboard.mp4`](media/android-keyboard.mp4).

## 4. Height change jumps instead of animating

**Platform:** iOS · **Demo:** [`src/demos/HeightDemo.tsx`](src/demos/HeightDemo.tsx)

The sheet has one height snap point that changes while it is open (`snapPoints={[300]}` →
`snapPoints={[560]}`, for example because the content grew). The sheet jumps to the new height in
a single frame. A sheet that follows its content's height can't grow or shrink smoothly.

**Expected:** the sheet animates to the new height.

<p align="center">
  <img src="media/ios-height.gif" width="300" alt="iOS: the sheet jumps between 300 and 560" />
</p>

Steps: open **Height change**, then tap **Grow to 560** and **Shrink to 300**.
Full recording: [`media/ios-height.mov`](media/ios-height.mov).

---

## License

MIT. See [LICENSE](LICENSE).
