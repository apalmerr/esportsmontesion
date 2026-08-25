export const serviceSlugs = [
  "bar",
  "eventos-privados",
  "padel",
  "futbol-sala",
  "volley",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceAccent: Record<ServiceSlug, string> = {
  bar: "from-accent/25 to-navy/50",
  "eventos-privados": "from-white/15 to-navy/50",
  padel: "from-sky-700/30 to-navy/50",
  "futbol-sala": "from-emerald-800/30 to-navy/50",
  volley: "from-orange-700/30 to-navy/50",
};

export const courtServices: ServiceSlug[] = ["padel", "futbol-sala", "volley"];
