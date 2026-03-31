# @your-scope/tamagui-embed-ui

A reusable Tamagui UI package for **React Native + Web**, including:

- shared Tamagui components
- a ready-to-use `SharedUIProvider`
- a cross-platform `EmbeddedFrame` component
  - **Web:** renders `iframe`
  - **React Native:** renders `react-native-webview`
- an `EmbeddedCard` wrapper for common embed layouts

## What this package solves

You can keep **one UI API** in your business code:

```tsx
<EmbeddedFrame url="https://example.com" />
```

and let the platform choose the implementation:

- `EmbeddedFrame.web.tsx` for Web
- `EmbeddedFrame.native.tsx` for React Native

## Install

```bash
pnpm add @your-scope/tamagui-embed-ui tamagui @tamagui/config react
```

For Web apps also install:

```bash
pnpm add react-dom
```

For React Native apps also install:

```bash
pnpm add react-native react-native-webview
```

If you use iOS, remember to run:

```bash
cd ios && pod install
```

## Build the package

```bash
npm install
npm run build
```

This emits compiled files into `dist/` while preserving platform-specific files like:

- `EmbeddedFrame.web.js`
- `EmbeddedFrame.native.js`

## Exported APIs

```ts
import {
  AppButton,
  EmbeddedCard,
  EmbeddedFrame,
  InfoCard,
  SharedUIProvider,
  StatusBadge,
  createSharedTamaguiConfig,
} from '@your-scope/tamagui-embed-ui'
```

## Quick Web usage

```tsx
import React from 'react'
import { Text, YStack } from 'tamagui'
import { EmbeddedCard, SharedUIProvider } from '@your-scope/tamagui-embed-ui'

export default function App() {
  return (
    <SharedUIProvider>
      <YStack p="$4" gap="$4">
        <Text>Hello web</Text>
        <EmbeddedCard url="https://example.com" heading="iframe demo" />
      </YStack>
    </SharedUIProvider>
  )
}
```

## Quick React Native usage

```tsx
import React from 'react'
import { YStack } from 'tamagui'
import { EmbeddedCard, SharedUIProvider } from '@your-scope/tamagui-embed-ui'

export default function App() {
  return (
    <SharedUIProvider>
      <YStack f={1} p="$4">
        <EmbeddedCard flex={1} frameHeight={500} url="https://example.com" />
      </YStack>
    </SharedUIProvider>
  )
}
```

## Host app Tamagui compiler setup

If your host app uses the Tamagui compiler, add this package name to `components` in your host app's `tamagui.build.ts`:

```ts
import type { TamaguiBuildOptions } from 'tamagui'

const config: TamaguiBuildOptions = {
  config: './tamagui.config.ts',
  components: ['tamagui', '@your-scope/tamagui-embed-ui'],
}

export default config
```

## Notes

- `iframe` only works on websites that allow embedding.
- `WebView` can render more pages, but page-to-host communication still depends on the embedded page.
- For messaging:
  - Web uses `window.postMessage`
  - React Native uses `window.ReactNativeWebView.postMessage`

## Project structure

```txt
src/
  components/
    EmbeddedFrame/
      EmbeddedFrame.native.tsx
      EmbeddedFrame.web.tsx
      EmbeddedFrame.types.ts
      index.ts
    AppButton.tsx
    EmbeddedCard.tsx
    InfoCard.tsx
    StatusBadge.tsx
  config/
    createSharedTamaguiConfig.ts
  provider/
    SharedUIProvider.tsx
  types/
    theme.ts
  index.ts
examples/
  mobile/
    App.tsx
  web/
    src/App.tsx
```

## Publish

Before publishing:

1. change the package name
2. change the repository URL
3. run `npm run build`
4. publish with npm or install from GitHub

Example GitHub install:

```bash
pnpm add github:yourname/tamagui-embed-ui
```
# xinya-tamagui-shared-ui
