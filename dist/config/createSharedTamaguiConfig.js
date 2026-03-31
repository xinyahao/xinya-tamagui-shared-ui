import { defaultConfig } from '@tamagui/config/v5';
import { createTamagui } from 'tamagui';
export function createSharedTamaguiConfig(options = {}) {
    return createTamagui({
        ...defaultConfig,
        themes: {
            ...defaultConfig.themes,
            light: {
                ...defaultConfig.themes.light,
                brandPrimary: '#4f46e5',
                cardBg: '#ffffff',
                success: '#16a34a',
                warning: '#d97706',
                danger: '#dc2626',
                ...options.light,
            },
            dark: {
                ...defaultConfig.themes.dark,
                brandPrimary: '#818cf8',
                cardBg: '#111827',
                success: '#22c55e',
                warning: '#f59e0b',
                danger: '#f87171',
                ...options.dark,
            },
        },
    });
}
