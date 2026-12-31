import { useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";

const DESKTOP_MEDIA_QUERY = "(min-width: 64rem)";

export function useNavbar() {
  // States
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);

  // Identifiers
  const navId = useId();

  // References

  // Garder la reference directe vers btn burger
  // Pour redonner focus quand menu ferme avec Echap (Accessibilitee)
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const accessibilityMobileRef = useRef<HTMLButtonElement>(null);
  const accessibilityDesktopRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<Element | null>(null);

  // Effects

  // Necessaire pour empecher le flash du menu lors du breakpoint
  // + fermeture menu quand interaction en dehors de Navbar
  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);

    const handleBreakpoint = () => {
      const active = document.activeElement;
      // Chgmt breakpoint peut faire devenir un element invisible et le navigateur
      // peut transferer le focus au body. Donc on prend dernier element focalise dans Navbar
      const focused = active === document.body ? lastFocusedRef.current : active;

      if (mediaQuery.matches) {
        // Mobile / Tablet -> Desktop
        // Le burger et le bouton accessibilite mobile disparaissent
        if (focused === toggleRef.current || focused === accessibilityMobileRef.current) {
          accessibilityDesktopRef.current?.focus();
        }
      } else {
        // Desktop -> Mobile / Tablet

        // Transfere le focus vers le bouton accessibilite mobile
        if (focused === accessibilityDesktopRef.current) {
          accessibilityMobileRef.current?.focus();
        }

        // Si le focus etait dans la navigation,
        // le transfere vers le burger avant fermeture du menu
        else if (navRef.current?.contains(focused)) {
          toggleRef.current?.focus();
        }
      }

      setIsAnimated(false);
      setIsOpen(false);
    };

    function handleOutsidePointer(event: PointerEvent) {
      // Check interaction a eu lieu en dehors de Navbar
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        // Oublie dernier focus memoriser dans Navbar car user a interagit a l'exterieur
        lastFocusedRef.current = null;
        setIsOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpoint);
    document.addEventListener("pointerdown", handleOutsidePointer);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpoint);
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, []);

  // Menu handlers
  function toggleMenu() {
    setIsAnimated(true);
    setIsOpen((previous) => !previous);
  }

  function closeMenu() {
    // Si menu ouvert et focus sur elem de la nav, restaure focus sur buger
    if (isOpen && navRef.current?.contains(document.activeElement)) {
      toggleRef.current?.focus();
    }

    setIsOpen(false);
  }

  // Focus handlers

  // Memorise le focus
  function handleFocus(event: FocusEvent<HTMLElement>) {
    lastFocusedRef.current = event.target;
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    // Verifie si prochain ekem focaliser se trouve en dehors de la navbar
    if (!event.currentTarget.contains(event.relatedTarget)) {
      // si destination focus connue, oublie dernier elem focaliser, sinon la conserve
      if (event.relatedTarget) {
        lastFocusedRef.current = null;
      }

      setIsOpen(false);
    }
  }

  // Keyboard handlers
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && isOpen && !event.defaultPrevented) {
      event.preventDefault();
      event.stopPropagation();

      toggleRef.current?.focus();
      setIsOpen(false);
    }
  }

  return {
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
  };
}
