import type { ReactNode } from "react";
import { Button, type ButtonProps } from "../Button/Button";

export type ButtonIconProps = Omit<
  ButtonProps,
  "iconOnly" | "fullWidth" | "children" | "aria-label"
> & {
  children: ReactNode;
  "aria-label": string;
};

export function ButtonIcon({
  variant = "ghost",
  size = "sm",
  children,
  ...props
}: ButtonIconProps) {
  return (
    <Button {...props} variant={variant} size={size} iconOnly>
      {children}
    </Button>
  );
}
