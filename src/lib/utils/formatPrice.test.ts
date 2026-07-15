import { describe, it, expect } from "vitest";
import { formatPrice } from "./formatPrice";

/**   = non-breaking space usado pelo Intl entre símbolo e número. */
const nbsp = / |\s/g;
const flat = (s: string) => s.replace(nbsp, " ");

describe("formatPrice", () => {
  it("formata BRL para pt", () => {
    expect(flat(formatPrice(62, "pt"))).toBe("R$ 62,00");
  });

  it("formata USD para en", () => {
    expect(formatPrice(62, "en")).toBe("$62.00");
  });

  it("formata EUR para es", () => {
    expect(flat(formatPrice(1299.5, "es"))).toBe("1299,50 €");
  });

  it("aceita zero", () => {
    expect(flat(formatPrice(0, "pt"))).toBe("R$ 0,00");
  });

  it("lança em valor negativo com valor e shape na mensagem", () => {
    expect(() => formatPrice(-1, "pt")).toThrow(/"-1".*>= 0/);
  });

  it("lança em NaN", () => {
    expect(() => formatPrice(Number.NaN, "pt")).toThrow(RangeError);
  });
});
