import { default as React } from 'react';

export interface TypographyProps {
    /** The typography variant to use */
    variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "h7" | "h8" | "h9" | "h10" | "subtitle1" | "subtitle2" | "body1" | "body2" | "caption" | "overline" | "navLabel";
    /** The HTML element to render */
    as?: keyof JSX.IntrinsicElements;
    /** Additional CSS classes */
    className?: string;
    /** Text content */
    children: React.ReactNode;
    /** Click handler */
    onClick?: () => void;
}
/**
 * Typography component that uses design tokens for consistent text styling.
 *
 * @example
 * ```tsx
 * <Typography variant="h1">Main Heading</Typography>
 * <Typography variant="body1">Body text content</Typography>
 * <Typography variant="caption" as="span">Small caption text</Typography>
 * ```
 */
export declare const Typography: React.FC<TypographyProps>;
//# sourceMappingURL=Typography.d.ts.map