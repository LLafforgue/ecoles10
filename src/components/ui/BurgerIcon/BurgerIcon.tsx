import clsx from "clsx";
import styles from "./BurgerIcon.module.scss";

export type BurgerIconProps = {
  isOpen?: boolean;
  className?: string;
};

export function BurgerIcon({ isOpen = false, className }: BurgerIconProps) {
  return (
    <span
      className={clsx(styles.burger, isOpen && styles["burger-open"], className)}
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </span>
  );
}
