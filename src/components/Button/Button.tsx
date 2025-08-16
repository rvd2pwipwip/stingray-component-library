import React from "react";
import { clsx } from "clsx";
import { Home } from "stingray-icons";
import styles from "./Button.module.css";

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
export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  startIcon,
  endIcon,
  iconOnly = false,
  className,
  children,
  onClick,
  type = "button",
  ...rest
}) => {
  // For icon-only buttons, use children as the icon if no startIcon is provided
  const iconContent = iconOnly ? startIcon || children || <Home /> : null;

  // For icon-only buttons, adjust padding
  const isIconOnly = iconOnly || (!children && (startIcon || endIcon));

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        "stingray-component",
        styles.button,
        styles[variant],
        styles[size],
        {
          [styles.fullWidth]: fullWidth,
          [styles.disabled]: disabled,
          [styles.iconOnly]: isIconOnly,
        },
        className
      )}
      {...rest}
    >
      {iconOnly ? (
        iconContent
      ) : (
        <>
          {startIcon && <span className={styles.icon}>{startIcon}</span>}
          {children && <span className={styles.label}>{children}</span>}
          {endIcon && <span className={styles.icon}>{endIcon}</span>}
        </>
      )}
    </button>
  );
};
