import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Text, YStack } from 'tamagui';
import { EmbeddedFrame } from './EmbeddedFrame';
export function EmbeddedCard({ heading = 'Embedded content', frameHeight = 480, url, title, allowedOrigins, onMessage, injectedJavaScript, ...rest }) {
    return (_jsxs(YStack, { gap: "$3", ...rest, children: [_jsx(Text, { fontSize: "$7", fontWeight: "700", children: heading }), _jsx(YStack, { height: frameHeight, overflow: "hidden", borderRadius: "$6", borderWidth: 1, borderColor: "$borderColor", children: _jsx(EmbeddedFrame, { url: url, title: title, allowedOrigins: allowedOrigins, onMessage: onMessage, injectedJavaScript: injectedJavaScript }) })] }));
}
