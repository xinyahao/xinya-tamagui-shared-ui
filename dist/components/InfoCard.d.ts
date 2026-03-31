import React from 'react';
import { type YStackProps } from 'tamagui';
export interface InfoCardProps extends YStackProps {
    title: string;
    children?: React.ReactNode;
}
export declare function InfoCard({ title, children, ...rest }: InfoCardProps): import("react/jsx-runtime").JSX.Element;
