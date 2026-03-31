import React from 'react';
import { type CreateSharedTamaguiConfigOptions } from '../config/createSharedTamaguiConfig';
import type { SharedThemeName } from '../types/theme';
export interface SharedUIProviderProps {
    children: React.ReactNode;
    defaultTheme?: SharedThemeName;
    configOverrides?: CreateSharedTamaguiConfigOptions;
}
export declare function SharedUIProvider({ children, defaultTheme, configOverrides, }: SharedUIProviderProps): import("react/jsx-runtime").JSX.Element;
