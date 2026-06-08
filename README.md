# vector-icons-migration

A demo app for walking through the [`react-native-vector-icons` migration guide](https://github.com/oblador/react-native-vector-icons/blob/master/MIGRATION.md).

The goal is to use this app as a baseline to showcase the migration from `@expo/vector-icons` to the new modular `@react-native-vector-icons/*` packages.

## Current state

This is the **third commit** — post-migration. The previous commit had the pre-migration baseline using `@expo/vector-icons`.

- `@react-native-vector-icons/ionicons` ^13.1.2
- `expo` ~56.0.9
- Home screen renders an `Ionicons` component and a rasterized icon via `Ionicons.getImageSource(...)` — same call sites as before, only the import changed.

The migration of the Expo Go - based app touched two things:

1. `src/app/index.tsx` — `import { Ionicons } from '@expo/vector-icons'` → `import Ionicons from '@react-native-vector-icons/ionicons'`.
2. `package.json` — removed `@expo/vector-icons`, added `@react-native-vector-icons/ionicons`.

## Bundled font assets — before vs. after

Output of `npx expo export --dump-assetmap -p ios`.

**Before** (using `@expo/vector-icons`): all 19 families ship even though only `Ionicons` is referenced, because the named-export barrel import pulls every family in.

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

Total font payload: ~4.0 MB. iOS JS bundle: 3.9 MB.

**After** (using `@react-native-vector-icons/ionicons`): only the family actually imported ships.

| Font         | Size   |
| ------------ | ------ |
| Ionicons.ttf | 390 KB |

Total font payload: 390 KB. iOS JS bundle: 3.5 MB. Asset count dropped from 56 to 38.

Note: this gain only applies to apps using the `import { Ionicons } from '@expo/vector-icons'` barrel form — apps already on the per-family subpath import (`import Ionicons from '@expo/vector-icons/Ionicons'`) only ship one font and won't see the same bundle-size win.

## Run it

```bash
pnpm install
pnpm ios   # or: pnpm android / pnpm web
```
