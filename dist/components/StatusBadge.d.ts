export type StatusTone = 'success' | 'warning' | 'danger';
export interface StatusBadgeProps {
    label: string;
    tone?: StatusTone;
}
export declare function StatusBadge({ label, tone }: StatusBadgeProps): import("react/jsx-runtime").JSX.Element;
