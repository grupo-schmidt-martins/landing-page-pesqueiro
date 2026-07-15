import { LOCALES, type Locale } from "$lib/types";

/** Locales que aparecem como prefixo na URL (pt é a raiz, sem prefixo). */
const PREFIXED: readonly Locale[] = ["en", "es"];

/** Remove um prefixo de locale (`/en`, `/es`) do pathname, se houver. */
function stripLocale(pathname: string): string {
  const segments = pathname.split("/");
  const first = segments[1];
  if (first && PREFIXED.includes(first as Locale)) {
    const rest = "/" + segments.slice(2).join("/");
    return rest === "/" ? "/" : rest.replace(/\/$/, "");
  }
  return pathname;
}

/**
 * Reescreve um pathname para o locale alvo, preservando a rota.
 *
 * `pt` → sem prefixo (`/`, `/sobre`); `en`/`es` → prefixado (`/en`, `/en/sobre`).
 *
 * @throws {RangeError} se `target` não for um locale suportado.
 *
 * @example
 * localizePath('/en', 'es')  // → '/es'
 * localizePath('/', 'en')    // → '/en'
 * localizePath('/es', 'pt')  // → '/'
 */
export function localizePath(pathname: string, target: Locale): string {
  if (!LOCALES.includes(target)) {
    throw new RangeError(
      `localizePath: locale inválido "${target}". Esperado: ${LOCALES.join(" | ")}.`,
    );
  }
  const base = stripLocale(pathname);
  if (target === "pt") return base;
  return base === "/" ? `/${target}` : `/${target}${base}`;
}
