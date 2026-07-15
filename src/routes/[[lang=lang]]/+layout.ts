import type { LayoutLoad } from "./$types";
import { applyLocale } from "$lib/i18n";
import type { Locale } from "$lib/types";

/** Landing estática: prerender das 3 versões (pt/en/es). */
export const prerender = true;

/**
 * Define o locale a partir do prefixo da URL antes de renderizar, garantindo
 * SSR/prerender já traduzido. Sem prefixo = pt (raiz).
 */
export const load: LayoutLoad = async ({ params }) => {
  const lang = (params.lang ?? "pt") as Locale;
  await applyLocale(lang);
  return { lang };
};
