export const serviceSlugs = [
  "bar",
  "eventos-privados",
  "padel",
  "futbol-sala",
  "volley",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceAccent: Record<ServiceSlug, string> = {
  bar: "from-amber-700/20 to-navy/40",
  "eventos-privados": "from-field/25 to-navy/40",
  padel: "from-sky-700/25 to-navy/40",
  "futbol-sala": "from-emerald-800/25 to-navy/40",
  volley: "from-orange-700/25 to-navy/40",
};
