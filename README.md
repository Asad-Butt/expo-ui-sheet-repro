<div align="center">

# Sheet Lab

**A reproduction app for four gaps in the community `BottomSheet` of [`@expo/ui`](https://docs.expo.dev/versions/latest/sdk/ui/)**,<br/>
each shown in a real app screen, with a recording of the current behaviour and of the fix.

<img src="media/home-ios.png" width="250" alt="Sheet Lab on iOS" />
&nbsp;&nbsp;&nbsp;
<img src="media/home-android.png" width="250" alt="Sheet Lab on Android" />

</div>

|   | Problem | Platforms | Screen | Demo |
|---|---|---|---|---|
| 1 | [Scrim colour can't be set](#1-scrim-colour) | iOS, Android | Share sheet | [`ScrimDemo.tsx`](src/demos/ScrimDemo.tsx) |
| 2 | [Corner radius can't be set](#2-corner-radius) | Android | Now playing | [`CornersDemo.tsx`](src/demos/CornersDemo.tsx) |
| 3 | [Keyboard covers the focused field](#3-keyboard-covers-the-focused-field) | iOS, Android | Checkout form | [`KeyboardDemo.tsx`](src/demos/KeyboardDemo.tsx) |
| 4 | [Height change jumps instead of animating](#4-height-change-jumps-instead-of-animating) | iOS | Order summary | [`HeightDemo.tsx`](src/demos/HeightDemo.tsx) |

**Before** is stock `@expo/ui` canary (`main` branch). **After** is the same app with the fixes
applied as a patch ([`with-patch`](../../tree/with-patch) branch), where the note in each sheet
turns green.

## Run it

```sh
npm install
npx expo run:ios        # or: npx expo run:android
```

To see the fixes, check out the `with-patch` branch first. Its `npm install` applies
[`patches/@expo+ui+59.0.0-canary-….patch`](../../tree/with-patch/patches) with `patch-package`.

| | Version |
|---|---|
| `expo`, `@expo/ui` | `59.0.0-canary-20261127212423-7d73b0a` |
| `react-native` | `0.89.0-rc.3` |
| iOS | iPhone 18 Pro simulator, iOS 27.2 |
| Android | Emulator, API 35 |

---

## 1. Scrim colour

**iOS, Android** · [`src/demos/ScrimDemo.tsx`](src/demos/ScrimDemo.tsx)

The dim behind the sheet can't be changed. iOS has no prop or SwiftUI modifier for it. On
Android, Compose `ModalBottomSheet` has `scrimColor`, but the community `BottomSheet` doesn't pass
it through.

**Fix:** `<BottomSheet scrimColor="rgba(8, 6, 20, 0.6)" />`. On iOS this is a new
`presentationDimmingColor` modifier; on Android it is forwarded to `ModalBottomSheet`.

| | iOS | Android |
|---|---|---|
| **Before** | <img src="media/ios-scrim-before.png" width="230" /> | <img src="media/android-scrim-before.png" width="230" /> |
| **After** | <img src="media/ios-scrim-after.png" width="230" /> | <img src="media/android-scrim-after.png" width="230" /> |

## 2. Corner radius

**Android** · [`src/demos/CornersDemo.tsx`](src/demos/CornersDemo.tsx)

The sheet asks for 36 dp top corners through `backgroundStyle`. On Android it always keeps
Material3's default shape, and `ModalBottomSheet` has no shape or radius prop. iOS already works
with `presentationCornerRadius`.

**Fix:** a `cornerRadius` prop on `ModalBottomSheet`. The community `BottomSheet` maps
`backgroundStyle`'s top radius to it on Android, and to `presentationCornerRadius` on iOS.

| Before | After |
|---|---|
| <img src="media/android-corners-before.png" width="260" /> | <img src="media/android-corners-after.png" width="260" /> |

## 3. Keyboard covers the focused field

**iOS, Android** · [`src/demos/KeyboardDemo.tsx`](src/demos/KeyboardDemo.tsx)

Tapping **Delivery notes**, the last field of the form, opens the keyboard over it. The field and
the **Pay** button stay hidden, and scrolling doesn't bring them above the keyboard. On Android
this happens even with the default `contentWindowInsets`, which are documented to pad the content
clear of the keyboard.

**Fix:** while the keyboard is up, the sheet gives its scroll view extra room for the part the
keyboard covers, and scrolls the focused field into view (iOS: in the keyboard's animation).
No new props.

| | Before | After |
|---|---|---|
| **iOS** | <img src="media/ios-keyboard-before.gif" width="230" /> | <img src="media/ios-keyboard-after.gif" width="230" /> |
| **Android** | <img src="media/android-keyboard-before.png" width="230" /> | <img src="media/android-keyboard-after.png" width="230" /> |

## 4. Height change jumps instead of animating

**iOS** · [`src/demos/HeightDemo.tsx`](src/demos/HeightDemo.tsx)

The order summary's height snap point changes while the sheet is open (`snapPoints={[420]}` →
`[540]` when the details are shown). The sheet jumps to the new height in a single frame.

**Fix:** `presentationDetents(detents, { animateHeightChanges: true })`, which the community
`BottomSheet` turns on. SwiftUI identifies a `.height(_:)` detent by its value, so a new value
is a new detent that UIKit switches to without animating. The fix keeps one custom detent whose
height changes, and animates the change in UIKit.

| Before | After |
|---|---|
| <img src="media/ios-height-before.gif" width="260" /> | <img src="media/ios-height-after.gif" width="260" /> |

Full recordings are in [`media/`](media).

---

MIT licensed. See [LICENSE](LICENSE).
