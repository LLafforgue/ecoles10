import { BaseLinkProps } from "@/types/common";
import NextLink from "next/link";
import clsx from "clsx";
import styles from "./Link.module.scss";

export type LinkProps = BaseLinkProps & {
  variant?: "primary" | "secondary";
  underline?: "always" | "hover" | "none";
  bold?: boolean;
};

export function Link({
  variant = "primary",
  underline = "always",
  bold = false,
  className,
  children,
  target,
  rel,
  ...props
}: LinkProps) {
  const enhancedRel = target === "_blank" ? clsx("noopener noreferrer", rel) : rel;
  return (
    <NextLink
      {...props}
      target={target}
      rel={enhancedRel}
      className={clsx(
        styles.link,
        styles[variant],
        styles[`underline-${underline}`],
        bold && styles["bold"],
        className,
      )}
    >
      {children}
    </NextLink>
  );
}
