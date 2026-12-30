import clsx from "clsx";
import styles from "./Logo.module.scss";
import Link from "next/link";
import Image from "next/image";
import { BaseLinkProps } from "@/types/common";

// We want to make href optional, but Link has obligatory href.
// And Logo don't need children -> Omit
export type LogoProps = Omit<BaseLinkProps, "href" | "children"> & {
  href?: BaseLinkProps["href"];
  sizes: string;
  alt?: string;
};

// Si logo est bien une image, il faudra preciser sizes pour opti dl.
// Et donc les differentes tailles voulu egalement en fonction du responsive.
export function Logo({
  href = "/",
  sizes,
  alt = "10/10 l'école inclusive - Acceuil",
  className,
  ...props
}: LogoProps) {
  return (
    <Link {...props} href={href} className={clsx(styles.logo, className)}>
      <Image
        src="/images/brand/ecoles10_logo.avif"
        alt={alt}
        fill
        sizes={sizes}
        loading="eager"
        className={styles.image}
      />
    </Link>
  );
}
