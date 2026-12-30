"use client";

import { useId, useRef, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { Logo } from "../../ui/Logo/Logo";
import { Link } from "../../ui/Link/Link";
import { NavLink } from "../../ui/NavLink/NavLink";
import { ButtonIcon } from "../../ui/ButtonIcon/ButtonIcon";
import { BurgerIcon } from "../../ui/BurgerIcon/BurgerIcon";
import { AccessibilityToggle } from "../../accessibility/AccessibilityToggle/AccessibilityToggle";
import styles from "./Navbar.module.scss";

export type NavbarItem = {
  href: string;
  text: string;
  exactPath?: boolean;
};

export type NavbarProps = {
  links?: NavbarItem[];
  cta?: {
    href: string;
    text: string;
  };
  className?: string;
};

export const navLinks: NavbarItem[] = [
  {
    href: "/",
    text: "Accueil",
  },
  {
    href: "/asso",
    text: "L'association",
  },
  {
    href: "/scolarite",
    text: "Scolarité",
  },
  {
    href: "/formation",
    text: "Formation",
  },
  {
    href: "/conseil",
    text: "Conseil",
  },
  {
    href: "/inscription",
    text: "Inscription",
  },
  {
    href: "/contact",
    text: "Contact",
  },
];

export const navCta = {
  href: "/admissions",
  text: "Nous rejoindre",
};

export function Navbar({ links = navLinks, cta = navCta, className }: NavbarProps) {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  const navId = useId();
  // Garder la reference directe vers btn burger
  // Pour redonner focus quand menu ferme avec Echap (Accessibilitee)
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Necessaire pour empecher le flash du menu lors du breakpoint
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 64rem)");

    const handleBreakpoint = () => {
      setIsAnimated(false);
      setIsOpen(false);
    };

    mediaQuery.addEventListener("change", handleBreakpoint);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpoint);
    };
  }, []);

  function closeMenu() {
    setIsOpen(false);
  }

  function toggleMenu() {
    setIsAnimated(true);
    setIsOpen((previous) => !previous);
  }

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    closeMenu();
  }

  return (
    <header
      className={clsx(styles.navbar, className)}
      data-menu-open={isOpen}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          closeMenu();
          toggleRef.current?.focus();
        }
      }}
    >
      <div className={styles.container}>
        <div className={styles.logo}>
          <Logo
            sizes="(max-width: 20rem) 7.5rem,
                   (min-width: 90rem) 11.25rem,
                   calc(6.43rem + 5.36vw)"
            onClick={closeMenu}
          />
        </div>

        <nav
          id={navId}
          aria-label="Navigation principale"
          className={clsx(styles.navigation, {
            [styles["navigation-open"]]: isOpen,
            [styles["navigation-animated"]]: isAnimated,
          })}
        >
          <ul className={styles.links}>
            {links.map(({ href, text, exactPath }) => (
              <li key={href}>
                <NavLink href={href} exactPath={exactPath} onClick={closeMenu}>
                  {text}
                </NavLink>
              </li>
            ))}
          </ul>

          {cta && (
            <Link href={cta.href} underline="none" bold className={styles.cta} onClick={closeMenu}>
              {cta.text}
            </Link>
          )}
        </nav>

        <div className={styles.actions}>
          <AccessibilityToggle />

          <ButtonIcon
            ref={toggleRef}
            className={styles["menu-toggle"]}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
            aria-controls={navId}
            onClick={toggleMenu}
          >
            <BurgerIcon isOpen={isOpen} />
          </ButtonIcon>
        </div>
      </div>
    </header>
  );
}
