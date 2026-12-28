import type { ComponentPropsWithoutRef } from "react";
import clsx from "clsx";
import styles from "./Button.module.scss";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  gradient?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  gradient = false,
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
        fullWidth && styles["full-width"],
        gradient && variant == "primary" && styles.gradient,
        className,
      )}
    >
      {children}
    </button>
  );
}
