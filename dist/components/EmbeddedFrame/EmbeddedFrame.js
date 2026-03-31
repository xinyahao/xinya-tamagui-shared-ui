import { jsx as _jsx } from "react/jsx-runtime";
import { Platform } from 'react-native';
let Impl;
if (Platform.OS === 'web') {
    Impl = require('./EmbeddedFrame.web').EmbeddedFrame;
}
else {
    Impl = require('./EmbeddedFrame.native').EmbeddedFrame;
}
export const EmbeddedFrame = (props) => {
    return _jsx(Impl, { ...props });
};
