import type { Testimonial } from "$lib/types";

/**
 * Depoimentos. PLACEHOLDER. `i18nKey` → `testimonials.items.<id>.{name,quote}`.
 */
export const testimonials: readonly Testimonial[] = [
  {
    id: "depoimento-marcia",
    i18nKey: "testimonials.items.depoimento-marcia",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
  },
  {
    id: "depoimento-joao",
    i18nKey: "testimonials.items.depoimento-joao",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: "depoimento-fernanda",
    i18nKey: "testimonials.items.depoimento-fernanda",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];
