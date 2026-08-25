import type { Lang } from "../i18n/config";

export type Localized = Record<Lang, string>;

export type CartaItem = {
  id: string;
  name: Localized;
  description: Localized;
  price: number;
  available: boolean;
};

export type CartaCategory = {
  id: string;
  name: Localized;
  items: CartaItem[];
};

export type Carta = {
  updatedAt: string;
  notice: Localized;
  categories: CartaCategory[];
};

export type MediaFile = {
  src: string;
  alt?: Localized | string;
};

export type MediaData = {
  carousel: Array<{ id: string; alt: Localized; src: string }>;
  galleries: Record<string, Array<string | MediaFile>>;
};
