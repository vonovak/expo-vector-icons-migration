# vector-icons-migration

A demo app for walking through the [`react-native-vector-icons` migration guide](https://github.com/oblador/react-native-vector-icons/blob/master/MIGRATION.md).

The goal is to use this app as a baseline to showcase the migration from `@expo/vector-icons` to the new modular `@react-native-vector-icons/*` packages.

## Current state

This is the **second commit** — pre-migration baseline. The migration itself will land in the next commit.

- `@expo/vector-icons` ^15.1.1
- `expo` ~56.0.9
- Home screen renders an `Ionicons` component and a rasterized icon via `Ionicons.getImageSource(...)`.

## Bundled font assets

Output of `npx expo export --dump-assetmap -p ios`, filtered to the vector-icons fonts that ship with the current setup:

| Font                       | Size   |
| -------------------------- | ------ |
| AntDesign.ttf              | 130 KB |
| Entypo.ttf                 | 66 KB  |
| EvilIcons.ttf              | 13 KB  |
| Feather.ttf                | 56 KB  |
| FontAwesome.ttf            | 166 KB |
| FontAwesome5_Brands.ttf    | 134 KB |
| FontAwesome5_Regular.ttf   | 34 KB  |
| FontAwesome5_Solid.ttf     | 203 KB |
| FontAwesome6_Brands.ttf    | 209 KB |
| FontAwesome6_Regular.ttf   | 68 KB  |
| FontAwesome6_Solid.ttf     | 424 KB |
| Fontisto.ttf               | 314 KB |
| Foundation.ttf             | 57 KB  |
| Ionicons.ttf               | 390 KB |
| MaterialCommunityIcons.ttf | 1.3 MB |
| MaterialIcons.ttf          | 357 KB |
| Octicons.ttf               | 69 KB  |
| SimpleLineIcons.ttf        | 54 KB  |
| Zocial.ttf                 | 26 KB  |

All 19 families ship even though only `Ionicons` is referenced. This is because the app uses the named-export form:

```ts
import { Ionicons } from "@expo/vector-icons";
```

That barrel import pulls every icon family in. Other import forms only ship the one font they reference and won't see the same bundle-size win from migrating.

## Run it

```bash
pnpm install
pnpm ios   # or: pnpm android / pnpm web
```
