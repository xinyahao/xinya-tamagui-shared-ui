export interface EmbeddedFrameMessage {
    type: string;
    payload?: unknown;
}
export interface EmbeddedFrameProps {
    url: string;
    title?: string;
    style?: any;
    allowedOrigins?: string[];
    onMessage?: (message: unknown) => void;
    injectedJavaScript?: string;
}
