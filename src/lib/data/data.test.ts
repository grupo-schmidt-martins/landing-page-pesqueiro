import { describe, it, expect } from "vitest";
import pt from "../i18n/locales/pt.json";
import en from "../i18n/locales/en.json";
import es from "../i18n/locales/es.json";
import { menuItems } from "./menu";
import { packages } from "./packages";
import { attractions } from "./attractions";
import { testimonials } from "./testimonials";
import { galleryPhotos } from "./gallery";

const locales = { pt, en, es } as Record<string, unknown>;

/** Resolve `a.b.c` num objeto; retorna undefined se faltar. */
function getPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[key];
    return undefined;
  }, obj);
}

/** Cada chave existe (e é string) nos 3 locales. */
function expectKeyInAllLocales(key: string): void {
  for (const [name, tree] of Object.entries(locales)) {
    expect(typeof getPath(tree, key), `${name}:${key}`).toBe("string");
  }
}

describe("integridade do cardápio", () => {
  it("ids únicos", () => {
    expect(new Set(menuItems.map((i) => i.id)).size).toBe(menuItems.length);
  });

  for (const item of menuItems) {
    it(`${item.id}: preço >= 0 e chaves i18n presentes`, () => {
      expect(item.priceBRL).toBeGreaterThanOrEqual(0);
      expectKeyInAllLocales(`${item.i18nKey}.name`);
      expectKeyInAllLocales(`${item.i18nKey}.desc`);
    });
  }
});

describe("integridade dos pacotes", () => {
  it("exatamente um pacote em destaque", () => {
    expect(packages.filter((p) => p.highlighted)).toHaveLength(1);
  });

  for (const pkg of packages) {
    it(`${pkg.id}: preço >= 0 e chaves i18n presentes`, () => {
      expect(pkg.priceBRL).toBeGreaterThanOrEqual(0);
      expectKeyInAllLocales(`${pkg.i18nKey}.name`);
      expectKeyInAllLocales(`${pkg.i18nKey}.desc`);
      expectKeyInAllLocales(`${pkg.i18nKey}.unit`);
    });
  }
});

describe("integridade de atrações, depoimentos e galeria", () => {
  for (const a of attractions) {
    it(`atração ${a.id}: chaves i18n presentes`, () => {
      expectKeyInAllLocales(`${a.i18nKey}.title`);
      expectKeyInAllLocales(`${a.i18nKey}.desc`);
    });
  }

  for (const t of testimonials) {
    it(`depoimento ${t.id}: nota 1..5 e chaves presentes`, () => {
      expect(t.rating).toBeGreaterThanOrEqual(1);
      expect(t.rating).toBeLessThanOrEqual(5);
      expectKeyInAllLocales(`${t.i18nKey}.name`);
      expectKeyInAllLocales(`${t.i18nKey}.quote`);
    });
  }

  for (const p of galleryPhotos) {
    it(`foto ${p.id}: alt i18n presente`, () => {
      expectKeyInAllLocales(p.i18nAltKey);
    });
  }
});
