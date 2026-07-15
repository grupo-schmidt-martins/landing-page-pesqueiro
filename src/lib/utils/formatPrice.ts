import type { Locale } from "$lib/types";

/** Moeda e formatação por locale. Preços de origem estão em BRL. */
const CURRENCY: Record<Locale, { locale: string; currency: string }> = {
  pt: { locale: "pt-BR", currency: "BRL" },
  en: { locale: "en-US", currency: "USD" },
  es: { locale: "es-ES", currency: "EUR" },
};

/**
 * Formata um valor numérico como moeda do locale.
 *
 * Não converte câmbio — usa o número como está, só troca símbolo/formato (o
 * cliente ajusta os valores por moeda depois). Ex.: `formatPrice(62, 'pt')`
 * → "R$ 62,00"; `formatPrice(62, 'en')` → "$62.00".
 *
 * @throws {RangeError} se `value` não for número finito >= 0.
 */
export function formatPrice(value: number, loc: Locale): string {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`formatPrice: preço inválido "${value}". Esperado: número finito >= 0.`);
  }
  const cfg = CURRENCY[loc];
  if (!cfg) {
    throw new RangeError(`formatPrice: locale inválido "${loc}". Esperado: pt | en | es.`);
  }
  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency: cfg.currency,
  }).format(value);
}
