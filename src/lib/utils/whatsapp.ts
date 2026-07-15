/** Só dígitos, entre 10 e 15 (padrão E.164 sem o `+`). */
const PHONE_PATTERN = /^\d{10,15}$/;

/**
 * Monta uma URL `https://wa.me/<phone>?text=<msg>` para abrir uma conversa.
 *
 * @param phone Telefone só com dígitos e DDI (ex.: "5544998887766").
 * @param message Texto pré-preenchido (opcional).
 * @throws {RangeError} se o telefone não tiver 10–15 dígitos.
 *
 * @example
 * buildWhatsAppUrl('5544998887766', 'Olá!')
 * // → 'https://wa.me/5544998887766?text=Ol%C3%A1!'
 */
export function buildWhatsAppUrl(phone: string, message = ""): string {
  if (!PHONE_PATTERN.test(phone)) {
    throw new RangeError(
      `buildWhatsAppUrl: telefone inválido "${phone}". Esperado: 10–15 dígitos com DDI, só números.`,
    );
  }
  const base = `https://wa.me/${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
