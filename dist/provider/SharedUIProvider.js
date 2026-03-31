import { jsx as _jsx } from "react/jsx-runtime";
import React from 'react';
import { TamaguiProvider, Theme } from 'tamagui';
import { createSharedTamaguiConfig, } from '../config/createSharedTamaguiConfig';
export function SharedUIProvider({ children, defaultTheme = 'light', configOverrides, }) {
    const config = React.useMemo(() => createSharedTamaguiConfig(configOverrides), [configOverrides]);
    return (_jsx(TamaguiProvider, { config: config, defaultTheme: defaultTheme, children: _jsx(Theme, { name: defaultTheme, children: children }) }));
}
