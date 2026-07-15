import type { MenuItem } from "$lib/types";

/**
 * Cardápio. PLACEHOLDER — preços e itens fictícios plausíveis para pesque-pague.
 * `i18nKey` aponta para `menu.items.<id>.{name,desc}` nos locales.
 * Imagens: URLs Unsplash trocáveis; soltar fotos reais em `static/images/`.
 */
export const menuItems: readonly MenuItem[] = [
  {
    id: "tilapia-grelhada",
    i18nKey: "menu.items.tilapia-grelhada",
    priceBRL: 62,
    category: "peixe",
    image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800&q=80",
  },
  {
    id: "pintado-na-brasa",
    i18nKey: "menu.items.pintado-na-brasa",
    priceBRL: 89,
    category: "peixe",
    image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=800&q=80",
  },
  {
    id: "tambaqui-assado",
    i18nKey: "menu.items.tambaqui-assado",
    priceBRL: 78,
    category: "peixe",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80",
  },
  {
    id: "iscas-de-tilapia",
    i18nKey: "menu.items.iscas-de-tilapia",
    priceBRL: 45,
    category: "porcao",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cee6a6?w=800&q=80",
  },
  {
    id: "porcao-mandioca",
    i18nKey: "menu.items.porcao-mandioca",
    priceBRL: 28,
    category: "porcao",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=800&q=80",
  },
  {
    id: "caldo-de-piranha",
    i18nKey: "menu.items.caldo-de-piranha",
    priceBRL: 34,
    category: "porcao",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
  },
  {
    id: "suco-natural",
    i18nKey: "menu.items.suco-natural",
    priceBRL: 12,
    category: "bebida",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80",
  },
  {
    id: "cerveja-artesanal",
    i18nKey: "menu.items.cerveja-artesanal",
    priceBRL: 18,
    category: "bebida",
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80",
  },
];
