"use client";

import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Link, type LinkProps } from "../Link/Link";
import styles from "./NavLink.module.scss";

export type NavLinkProps = Omit<LinkProps, "href" | "aria-current"> & {
  href: string;
  exactPath?: boolean;
};

export function NavLink({
  href,
  exactPath = false,
  underline = "none",
  className,
  children,
  ...props
}: NavLinkProps) {
  const pathname = usePathname();

  const isCurrentPage = pathname === href;

  const isActive =
    exactPath || href === "/" ? isCurrentPage : isCurrentPage || pathname.startsWith(`${href}/`);

  return (
    <Link
      {...props}
      href={href}
      underline={underline}
      aria-current={isCurrentPage ? "page" : undefined}
      className={clsx(styles["nav-link"], isActive && styles.active, className)}
    >
      {children}
    </Link>
  );
}
