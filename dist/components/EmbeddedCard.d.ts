import { type YStackProps } from 'tamagui';
import { type EmbeddedFrameProps } from './EmbeddedFrame';
export interface EmbeddedCardProps extends Omit<EmbeddedFrameProps, 'style'>, YStackProps {
    heading?: string;
    frameHeight?: number;
}
export declare function EmbeddedCard({ heading, frameHeight, url, title, allowedOrigins, onMessage, injectedJavaScript, ...rest }: EmbeddedCardProps): import("react/jsx-runtime").JSX.Element;
