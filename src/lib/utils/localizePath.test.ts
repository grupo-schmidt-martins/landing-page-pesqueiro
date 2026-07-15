import { describe, it, expect } from "vitest";
import { localizePath } from "./localizePath";

describe("localizePath", () => {
  it("raiz pt -> en", () => {
    expect(localizePath("/", "en")).toBe("/en");
  });

  it("troca en -> es", () => {
    expect(localizePath("/en", "es")).toBe("/es");
  });

  it("volta es -> pt (sem prefixo)", () => {
    expect(localizePath("/es", "pt")).toBe("/");
  });

  it("preserva subrota ao trocar", () => {
    expect(localizePath("/en/sobre", "es")).toBe("/es/sobre");
    expect(localizePath("/en/sobre", "pt")).toBe("/sobre");
  });

  it("mantém pathname sem prefixo em pt", () => {
    expect(localizePath("/sobre", "en")).toBe("/en/sobre");
  });

  it("lança em locale inválido citando as opções", () => {
    // @ts-expect-error teste de guarda em runtime
    expect(() => localizePath("/", "de")).toThrow(/"de".*pt \| en \| es/);
  });
});
