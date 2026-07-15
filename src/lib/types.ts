/**
 * Tipos de domínio da landing (Pesque e Pague Paraíso).
 *
 * Os dados estruturais (preço, imagem, id) vivem em `src/lib/data/*`; o texto
 * traduzível (nome, descrição) resolve por chave i18n (`i18nKey`) via svelte-i18n.
 * Assim um mesmo item aparece em pt/en/es sem duplicar a estrutura.
 */

/** Locales suportados. `pt` é principal/fallback. */
export type Locale = "pt" | "en" | "es";

export const LOCALES: readonly Locale[] = ["pt", "en", "es"] as const;

/** Link de navegação; `href` é uma âncora na página (`#cardapio`). */
export interface NavLink {
  readonly href: string;
  readonly i18nKey: string;
}

/** Peixe/prato do cardápio. Preço em BRL (número, não string). */
export interface MenuItem {
  readonly id: string;
  readonly i18nKey: string;
  readonly priceBRL: number;
  readonly image: string;
  readonly category: MenuCategory;
}

export type MenuCategory = "peixe" | "porcao" | "bebida";

/** Diferencial/atração exibido em card. `icon` é um emoji simples. */
export interface Attraction {
  readonly id: string;
  readonly i18nKey: string;
  readonly icon: string;
  readonly image: string;
}

/** Pacote/plano. `priceBRL` é o valor base; `highlighted` destaca o card. */
export interface Package {
  readonly id: string;
  readonly i18nKey: string;
  readonly priceBRL: number;
  readonly image: string;
  readonly highlighted: boolean;
}

/** Depoimento. `rating` de 1 a 5. */
export interface Testimonial {
  readonly id: string;
  readonly i18nKey: string;
  readonly rating: number;
  readonly avatar: string;
}

/** Dados fixos do negócio (não traduzíveis). */
export interface SiteInfo {
  readonly whatsappPhone: string;
  readonly displayPhone: string;
  readonly email: string;
  readonly addressLines: readonly string[];
  readonly mapEmbedUrl: string;
  readonly mapLinkUrl: string;
  readonly instagram: string;
  readonly facebook: string;
}
