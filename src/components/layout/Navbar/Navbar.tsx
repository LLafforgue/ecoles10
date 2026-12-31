"use client";

import { useNavbar } from "./useNavbar";
import clsx from "clsx";

import { Logo } from "../../ui/Logo/Logo";
import { Link } from "../../ui/Link/Link";
import { NavLink } from "../../ui/NavLink/NavLink";
import { ButtonIcon } from "../../ui/ButtonIcon/ButtonIcon";
import { BurgerIcon } from "../../ui/BurgerIcon/BurgerIcon";
import { AccessibilityToggle } from "../../accessibility/AccessibilityToggle/AccessibilityToggle";
import { navLinks, navCta, NavbarItem } from "./index";
import styles from "./Navbar.module.scss";

export type NavbarProps = {
  links?: NavbarItem[];
  cta?: {
    href: string;
    text: string;
  };
  className?: string;
};

export function Navbar({ links = navLinks, cta = navCta, className }: NavbarProps) {
  const {
    navId,
    isOpen,
    isAnimated,
    headerRef,
    navRef,
    toggleRef,
    accessibilityMobileRef,
    accessibilityDesktopRef,
    toggleMenu,
    closeMenu,
    handleFocus,
    handleBlur,
    handleKeyDown,
  } = useNavbar();

  return (
    <header
      ref={headerRef}
      className={clsx(styles.navbar, className)}
      data-menu-open={isOpen}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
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

        <div className={styles.actions}>
          {/* Ajout de Dialog.Trigger plus tard */}
          <AccessibilityToggle ref={accessibilityMobileRef} aria-disabled="true" />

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

        <nav
          ref={navRef}
          id={navId}
          tabIndex={-1}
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

        <div className={styles["desktop-actions"]}>
          <AccessibilityToggle ref={accessibilityDesktopRef} aria-disabled="true" />
        </div>
      </div>
    </header>
  );
}
