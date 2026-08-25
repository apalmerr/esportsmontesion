import { defaultLang, isLang, languages, type Lang } from "./config";

const LANG_COOKIE = "lang";

export function localizePath(lang: Lang, path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return normalized;
  if (normalized === "/") return `/${lang}`;
  return `/${lang}${normalized}`;
}

export function stripLangPrefix(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && isLang(parts[0]) && parts[0] !== defaultLang) {
    const rest = parts.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname || "/";
}

export function langFromPath(pathname: string): Lang {
  const first = pathname.split("/").filter(Boolean)[0];
  if (isLang(first) && first !== defaultLang) return first;
  return defaultLang;
}

export function switchLangPath(next: Lang, pathname: string): string {
  return localizePath(next, stripLangPrefix(pathname));
}

export { LANG_COOKIE, languages };
