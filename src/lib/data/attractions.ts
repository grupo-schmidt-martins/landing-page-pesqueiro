import type { Attraction } from "$lib/types";

/**
 * Atrações/diferenciais. PLACEHOLDER. `i18nKey` → `attractions.items.<id>.{title,desc}`.
 */
export const attractions: readonly Attraction[] = [
  {
    id: "pescaria-esportiva",
    i18nKey: "attractions.items.pescaria-esportiva",
    icon: "🎣",
    image: "https://images.unsplash.com/photo-1516132006923-6cf348e5dee2?w=800&q=80",
  },
  {
    id: "lago-farto",
    i18nKey: "attractions.items.lago-farto",
    icon: "🐟",
    image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80",
  },
  {
    id: "area-familia",
    i18nKey: "attractions.items.area-familia",
    icon: "👨‍👩‍👧",
    image: "https://images.unsplash.com/photo-1502301197179-65228ab57f78?w=800&q=80",
  },
  {
    id: "quiosque-churrasco",
    i18nKey: "attractions.items.quiosque-churrasco",
    icon: "🔥",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
  },
];
