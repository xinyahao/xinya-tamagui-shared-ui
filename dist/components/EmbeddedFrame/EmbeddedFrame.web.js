import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useMemo, useRef } from 'react';
export function EmbeddedFrame({ url, title = 'embedded-frame', style, onMessage, }) {
    const iframeRef = useRef(null);
    useEffect(() => {
        if (!onMessage)
            return;
        const handler = (event) => {
            onMessage(event.data);
        };
        window.addEventListener('message', handler);
        return () => window.removeEventListener('message', handler);
    }, [onMessage]);
    const mergedStyle = useMemo(() => ({
        width: '100%',
        height: '100%',
        border: 'none',
        ...(style ?? {}),
    }), [style]);
    return _jsx("iframe", { ref: iframeRef, src: url, title: title, style: mergedStyle });
}
