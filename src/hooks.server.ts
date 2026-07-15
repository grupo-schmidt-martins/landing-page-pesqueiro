import type { Handle } from "@sveltejs/kit";

/** Deriva o locale do prefixo da URL para o atributo `<html lang>`. */
function langFromPath(pathname: string): string {
  const first = pathname.split("/")[1];
  return first === "en" || first === "es" ? first : "pt";
}

/** Injeta `lang` no `%lang%` do app.html (funciona também no prerender). */
export const handle: Handle = ({ event, resolve }) => {
  const lang = langFromPath(event.url.pathname);
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace("%lang%", lang),
  });
};
