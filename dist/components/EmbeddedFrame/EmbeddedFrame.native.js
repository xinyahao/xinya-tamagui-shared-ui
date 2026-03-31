import { jsx as _jsx } from "react/jsx-runtime";
import { StyleSheet } from 'react-native';
import WebView from 'react-native-webview';
export function EmbeddedFrame({ url, style, onMessage, injectedJavaScript, }) {
    return (_jsx(WebView, { source: { uri: url }, style: StyleSheet.flatten([styles.webview, style]), originWhitelist: ['*'], javaScriptEnabled: true, domStorageEnabled: true, injectedJavaScript: injectedJavaScript, onMessage: (event) => {
            onMessage?.(event.nativeEvent.data);
        } }));
}
const styles = StyleSheet.create({
    webview: {
        flex: 1,
    },
});
