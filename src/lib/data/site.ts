import type { SiteInfo } from "$lib/types";

/**
 * Dados fixos do negócio. PLACEHOLDER — trocar por dados reais do cliente
 * (telefone, e-mail, endereço). Coordenadas são as do Google Maps do local.
 */
export const site: SiteInfo = {
  whatsappPhone: "5544998887766",
  displayPhone: "(44) 99888-7766",
  email: "contato@pesqueiroparaiso.com.br",
  addressLines: ["Estrada do Lago, km 4 — Zona Rural", "Andirá — PR, 86380-000"],
  // coords do Google Maps: -23.3350525, -50.149882
  mapEmbedUrl: "https://www.google.com/maps?q=-23.3350525,-50.149882&z=14&output=embed",
  mapLinkUrl:
    "https://www.google.com/maps/place/Pesque+e+Pague+Para%C3%ADso/@-23.3350525,-50.149882,15z",
  instagram: "https://instagram.com/pesqueiroparaiso",
  facebook: "https://facebook.com/pesqueiroparaiso",
};
