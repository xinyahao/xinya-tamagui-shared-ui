import { jsx as _jsx } from "react/jsx-runtime";
import { Button } from 'tamagui';
export function AppButton(props) {
    return (_jsx(Button, { backgroundColor: "$brandPrimary", color: "white", borderRadius: "$6", pressStyle: { opacity: 0.85 }, ...props }));
}
