import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Text, YStack } from 'tamagui';
export function InfoCard({ title, children, ...rest }) {
    return (_jsxs(YStack, { backgroundColor: "$cardBg", borderRadius: "$6", borderWidth: 1, borderColor: "$borderColor", padding: "$4", gap: "$3", ...rest, children: [_jsx(Text, { fontSize: "$7", fontWeight: "700", children: title }), children] }));
}
