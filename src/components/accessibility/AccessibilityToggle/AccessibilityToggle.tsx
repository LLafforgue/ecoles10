import clsx from "clsx";

import { Button, type ButtonProps } from "../../ui/Button/Button";
import { AccessibilityIcon } from "../../ui/AccessibilityIcon/AccessibilityIcon";

import styles from "./AccessibilityToggle.module.scss";

export type AccessibilityToggleProps = Omit<
  ButtonProps,
  "children" | "variant" | "size" | "iconOnly" | "fullWidth" | "gradient"
>;

export function AccessibilityToggle({ className, ...props }: AccessibilityToggleProps) {
  return (
    <Button
      {...props}
      variant="ghost"
      size="sm"
      className={clsx(styles.toggle, className)}
      aria-label="Accessibilité"
    >
      <AccessibilityIcon />

      <span className={styles.text}>Accessibilité</span>
    </Button>
  );
}
