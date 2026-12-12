// Only allow checkout/portal return URLs that point back to this app.
const ALLOWED_HOSTS = ["jaqtryp.com", "www.jaqtryp.com", "localhost"];
const ALLOWED_SUFFIXES = [".lovable.app", ".lovableproject.com", ".lovable.dev"];

export function isAllowedAppUrl(value: string): boolean {
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" && !(u.protocol === "http:" && u.hostname === "localhost")) return false;
    const h = u.hostname.toLowerCase();
    return ALLOWED_HOSTS.includes(h) || ALLOWED_SUFFIXES.some((s) => h.endsWith(s));
  } catch {
    return false;
  }
}

export function assertAllowedAppUrl(value: string): string {
  if (!isAllowedAppUrl(value)) throw new Error("Invalid return URL");
  return value;
}
