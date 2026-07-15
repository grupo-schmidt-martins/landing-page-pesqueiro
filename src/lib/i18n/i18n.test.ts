import { describe, it, expect } from "vitest";
import pt from "./locales/pt.json";
import en from "./locales/en.json";
import es from "./locales/es.json";

type Tree = { [key: string]: string | Tree };

/** Achata `{a:{b:'x'}}` em `['a.b']` para comparar conjuntos de chaves. */
function flatKeys(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([k, v]) => {
    const path = prefix ? `${prefix}.${k}` : k;
    return typeof v === "string" ? [path] : flatKeys(v, path);
  });
}

const locales = { pt, en, es } as Record<string, Tree>;

describe("paridade de chaves i18n", () => {
  const ptKeys = new Set(flatKeys(pt as Tree));

  for (const [name, tree] of Object.entries(locales)) {
    it(`${name} tem exatamente as mesmas chaves de pt`, () => {
      const keys = new Set(flatKeys(tree));
      const missing = [...ptKeys].filter((k) => !keys.has(k));
      const extra = [...keys].filter((k) => !ptKeys.has(k));
      expect({ missing, extra }).toEqual({ missing: [], extra: [] });
    });
  }
});
