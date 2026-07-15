import { describe, it, expect } from "vitest";
import { buildWhatsAppUrl } from "./whatsapp";

describe("buildWhatsAppUrl", () => {
  it("monta URL sem mensagem", () => {
    expect(buildWhatsAppUrl("5544998887766")).toBe("https://wa.me/5544998887766");
  });

  it("encoda a mensagem", () => {
    expect(buildWhatsAppUrl("5544998887766", "Olá!")).toBe(
      "https://wa.me/5544998887766?text=Ol%C3%A1!",
    );
  });

  it("lança em telefone com letras, citando valor e shape", () => {
    expect(() => buildWhatsAppUrl("abc")).toThrow(/"abc".*10.15 d/);
  });

  it("lança em telefone curto demais", () => {
    expect(() => buildWhatsAppUrl("123")).toThrow(RangeError);
  });
});
