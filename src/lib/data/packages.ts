import type { Package } from "$lib/types";

/**
 * Pacotes/planos. PLACEHOLDER. `i18nKey` → `packages.items.<id>.{name,desc,features}`.
 * `priceBRL` é valor base (por kg, por pessoa ou fixo — descrito no texto i18n).
 */
export const packages: readonly Package[] = [
  {
    id: "pesque-pague-kg",
    i18nKey: "packages.items.pesque-pague-kg",
    priceBRL: 39,
    highlighted: false,
    image: "https://images.unsplash.com/photo-1498654200943-1088dd4438ae?w=800&q=80",
  },
  {
    id: "day-use-familia",
    i18nKey: "packages.items.day-use-familia",
    priceBRL: 129,
    highlighted: true,
    image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=800&q=80",
  },
  {
    id: "festa-aniversario",
    i18nKey: "packages.items.festa-aniversario",
    priceBRL: 890,
    highlighted: false,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
  },
];
