import type { Config, Context } from "@netlify/edge-functions";

const LOCALES = ["es", "ca", "en"] as const;
type Locale = (typeof LOCALES)[number];

function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "es";
  const ranked = acceptLanguage.split(",").map((part) => {
    const [tag, q] = part.trim().split(";q=");
    return { tag: (tag || "").toLowerCase(), q: q ? Number(q) : 1 };
  });
  ranked.sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (base === "ca" || base === "en" || base === "es") return base;
  }
  return "es";
}

function isBot(ua: string) {
  return /bot|crawler|spider|google|bing|yandex|baidu|duckduck|slurp|facebook|preview/i.test(ua);
}

export default async (request: Request, _context: Context) => {
  const url = new URL(request.url);
  const path = url.pathname;

  if (
    path === "/carta" ||
    path.startsWith("/carta/") ||
    path.startsWith("/admin") ||
    path.startsWith("/images/") ||
    path.startsWith("/_astro/") ||
    path === "/favicon.svg" ||
    path === "/robots.txt" ||
    path.startsWith("/sitemap")
  ) {
    return;
  }

  if (path === "/ca" || path.startsWith("/ca/") || path === "/en" || path.startsWith("/en/")) {
    return;
  }

  if (isBot(request.headers.get("user-agent") || "")) return;

  const cookie = request.headers.get("cookie") || "";
  const cookieMatch = cookie.match(/(?:^|;\s*)lang=(es|ca|en)/);
  const locale: Locale = cookieMatch ? (cookieMatch[1] as Locale) : detectLocale(request.headers.get("accept-language"));

  if (locale === "es") return;

  const next = new URL(request.url);
  next.pathname = `/${locale}${path === "/" ? "" : path}`;
  return Response.redirect(next, 302);
};

export const config: Config = {
  path: "/*",
};
