/**
 * Galeria de fotos. PLACEHOLDER — URLs Unsplash trocáveis.
 * `alt` resolve por chave i18n `gallery.alt.<id>`.
 */
export interface GalleryPhoto {
  readonly id: string;
  readonly src: string;
  readonly i18nAltKey: string;
}

export const galleryPhotos: readonly GalleryPhoto[] = [
  {
    id: "lago-amanhecer",
    i18nAltKey: "gallery.alt.lago-amanhecer",
    src: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800&q=80",
  },
  {
    id: "peixe-fisgado",
    i18nAltKey: "gallery.alt.peixe-fisgado",
    src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800&q=80",
  },
  {
    id: "prato-peixe",
    i18nAltKey: "gallery.alt.prato-peixe",
    src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
  },
  {
    id: "familia-pier",
    i18nAltKey: "gallery.alt.familia-pier",
    src: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80",
  },
  {
    id: "churrasco-quiosque",
    i18nAltKey: "gallery.alt.churrasco-quiosque",
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
  },
  {
    id: "por-do-sol",
    i18nAltKey: "gallery.alt.por-do-sol",
    src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80",
  },
];
