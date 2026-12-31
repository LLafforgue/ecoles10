export type NavbarItem = {
  href: string;
  text: string;
  exactPath?: boolean;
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
    href: "/contact",
    text: "Contact",
  },
];

export const navCta = {
  href: "/admissions",
  text: "Nous rejoindre",
};
