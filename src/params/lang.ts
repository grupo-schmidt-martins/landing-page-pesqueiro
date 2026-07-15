import type { ParamMatcher } from "@sveltejs/kit";

/**
 * Aceita só locales prefixados na URL (`/en`, `/es`). PT é a raiz sem prefixo,
 * então não entra aqui. Uma rota como `/de` não casa e cai em 404.
 */
export const match: ParamMatcher = (param): param is "en" | "es" => {
  return param === "en" || param === "es";
};
