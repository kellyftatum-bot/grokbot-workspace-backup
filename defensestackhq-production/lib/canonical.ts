import { SITE_HOST, SITE_URL } from "./site-url";

const APEX = SITE_HOST;

export function normalizeHost(host: string): string {
  return host.split(":")[0].toLowerCase();
}

function hostWithPort(host: string): string {
  const [name, port] = host.trim().split(":");
  return port ? `${name.toLowerCase()}:${port}` : name.toLowerCase();
}

export function needsTrailingSlash(pathname: string): boolean {
  if (pathname.startsWith("/_next")) return false;
  if (pathname.startsWith("/api/")) return false;
  if (pathname === "/") return false;
  if (/\.[a-z0-9]+$/i.test(pathname)) return false;
  return !pathname.endsWith("/");
}

export function canonicalPath(pathname: string): string {
  return needsTrailingSlash(pathname) ? `${pathname}/` : pathname;
}

/**
 * Returns an absolute URL when the request should 301, or null when it is already canonical.
 * Production hosts (apex and www) are forced to SITE_URL.
 * Other hosts (local, preview) only gain a trailing slash on page paths.
 */
export function canonicalRedirect(input: {
  host: string;
  proto: string;
  pathname: string;
  search?: string;
}): string | null {
  const host = normalizeHost(input.host);
  const proto = input.proto.replace(":", "").toLowerCase();
  const pathname = input.pathname || "/";
  const search = input.search ?? "";
  const path = canonicalPath(pathname);
  const isProduction = host === APEX || host === `www.${APEX}`;

  if (isProduction) {
    if (host === APEX && proto === "https" && path === pathname) return null;
    return `${SITE_URL}${path}${search}`;
  }

  if (path === pathname) return null;
  const protocol = proto === "http" ? "http" : "https";
  return `${protocol}://${hostWithPort(input.host)}${path}${search}`;
}
