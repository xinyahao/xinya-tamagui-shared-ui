import React from 'react'
import { TamaguiProvider, Theme } from 'tamagui'
import {
  createSharedTamaguiConfig,
  type CreateSharedTamaguiConfigOptions,
} from '../config/createSharedTamaguiConfig'
import type { SharedThemeName } from '../types/theme'

export interface SharedUIProviderProps {
  children: React.ReactNode
  defaultTheme?: SharedThemeName
  configOverrides?: CreateSharedTamaguiConfigOptions
}

export function SharedUIProvider({
  children,
  defaultTheme = 'light',
  configOverrides,
}: SharedUIProviderProps) {
  const config = React.useMemo(
    () => createSharedTamaguiConfig(configOverrides),
    [configOverrides]
  )

  return (
    <TamaguiProvider config={config} defaultTheme={defaultTheme}>
      <Theme name={defaultTheme}>{children}</Theme>
    </TamaguiProvider>
  )
}
