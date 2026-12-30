import type { ComponentPropsWithRef } from "react";
import clsx from "clsx";
import styles from "./Button.module.scss";

export type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  gradient?: boolean;
  iconOnly?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  gradient = false,
  iconOnly = false,
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={clsx(
        styles.button,
        styles[variant],
        styles[size],
        fullWidth && !iconOnly && styles["full-width"],
        gradient && variant == "primary" && styles.gradient,
        iconOnly && styles["icon-only"],
        className,
      )}
    >
      {children}
    </button>
  );
}
