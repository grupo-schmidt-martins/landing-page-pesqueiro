import { register, init, locale, waitLocale } from "svelte-i18n";
import type { Locale } from "$lib/types";

/**
 * Configuração do svelte-i18n. PT é principal e fallback.
 * Dicionários carregados sob demanda (async) para SSR + tree-shaking.
 */

const FALLBACK: Locale = "pt";

register("pt", () => import("./locales/pt.json"));
register("en", () => import("./locales/en.json"));
register("es", () => import("./locales/es.json"));

let started = false;

/** Inicializa o i18n uma única vez (idempotente entre client/SSR). */
export function setupI18n(): void {
  if (started) return;
  init({ fallbackLocale: FALLBACK, initialLocale: FALLBACK });
  started = true;
}

/**
 * Aplica um locale e aguarda o dicionário carregar. Usado no `load` das rotas
 * para garantir que o SSR renderize já traduzido.
 */
export async function applyLocale(next: Locale): Promise<void> {
  setupI18n();
  locale.set(next);
  await waitLocale(next);
}
