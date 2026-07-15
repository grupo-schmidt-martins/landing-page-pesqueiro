import type { NavLink } from "$lib/types";

/** Âncoras da navegação. `i18nKey` → `nav.<key>`. */
export const navLinks: readonly NavLink[] = [
  { href: "#atracoes", i18nKey: "nav.attractions" },
  { href: "#cardapio", i18nKey: "nav.menu" },
  { href: "#pacotes", i18nKey: "nav.packages" },
  { href: "#galeria", i18nKey: "nav.gallery" },
  { href: "#contato", i18nKey: "nav.contact" },
];
