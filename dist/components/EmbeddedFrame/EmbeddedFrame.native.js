import { jsx as _jsx } from "react/jsx-runtime";
import React from 'react';
import { StyleSheet } from 'react-native';
import WebView from 'react-native-webview';
export function EmbeddedFrame({ url, style, allowedOrigins, onMessage, injectedJavaScript, }) {
    const originWhitelist = React.useMemo(() => {
        if (allowedOrigins && allowedOrigins.length > 0) {
            return allowedOrigins;
        }
        try {
            return [new URL(url).origin];
        }
        catch {
            return ['https://*', 'http://*'];
        }
    }, [allowedOrigins, url]);
    return (_jsx(WebView, { source: { uri: url }, style: StyleSheet.flatten([styles.webview, style]), originWhitelist: originWhitelist, javaScriptEnabled: true, domStorageEnabled: true, injectedJavaScript: injectedJavaScript, onMessage: (event) => {
            onMessage?.(event.nativeEvent.data);
        } }));
}
const styles = StyleSheet.create({
    webview: {
        flex: 1,
    },
});
