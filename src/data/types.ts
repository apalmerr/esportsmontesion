import type { Lang } from "../i18n/config";
import { serviceSlugs } from "./services";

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
  note?: Localized;
  display?: "script" | "caps";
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

export type ClubContact = {
  name: Localized;
  shortName: string;
  address: string;
  mapsUrl: string;
  email: string;
  phone: string;
  whatsapp: string;
  playtomic: Localized;
  hours: Localized;
};

export const allServiceSlugs = serviceSlugs;
