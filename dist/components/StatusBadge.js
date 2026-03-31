import { jsx as _jsx } from "react/jsx-runtime";
import { Text, XStack } from 'tamagui';
const toneMap = {
    success: '$success',
    warning: '$warning',
    danger: '$danger',
};
export function StatusBadge({ label, tone = 'success' }) {
    return (_jsx(XStack, { alignItems: "center", alignSelf: "flex-start", backgroundColor: toneMap[tone], borderRadius: "$12", paddingHorizontal: "$3", paddingVertical: "$2", children: _jsx(Text, { color: "white", fontSize: "$3", fontWeight: "600", children: label }) }));
}
