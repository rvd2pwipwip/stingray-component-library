import { default as React } from 'react';

export interface ButtonProps {
    /** Button visual style variant */
    variant?: "primary" | "secondary" | "ghost";
    /** Button size */
    size?: "sm" | "md" | "lg";
    /** Disabled state */
    disabled?: boolean;
    /** Full width button */
    fullWidth?: boolean;
    /** Icon to display at the start of the button */
    startIcon?: React.ReactNode;
    /** Icon to display at the end of the button */
    endIcon?: React.ReactNode;
    /** When true, only shows an icon without text */
    iconOnly?: boolean;
    /** Additional CSS classes */
    className?: string;
    /** Button content */
    children?: React.ReactNode;
    /** Click handler */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Button type */
    type?: "button" | "submit" | "reset";
}
/**
 * Button component that uses design tokens for consistent styling and theming.
 * Supports start icons, end icons, and icon-only variants matching Figma specifications.
 *
 * @example
 * ```tsx
 * // Basic buttons
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   Primary Button
 * </Button>
 *
 * // With icons
 * <Button variant="primary" startIcon={<Home />}>
 *   Home
 * </Button>
 *
 * <Button variant="secondary" endIcon={<ArrowRight />}>
 *   Next
 * </Button>
 *
 * // Icon-only button
 * <Button variant="primary" iconOnly>
 *   <Home />
 * </Button>
 * ```
 */
export declare const Button: React.FC<ButtonProps>;
//# sourceMappingURL=Button.d.ts.map