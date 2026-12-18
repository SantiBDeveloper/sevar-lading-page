import { servicePages } from "./data/service-pages";

export const routePaths = ["/", ...servicePages.map((page) => page.path)];

export const normalizePath = (pathname) => pathname.replace(/\/+$/, "") || "/";

// Unknown paths never reach the app in production: the host answers 404
// because only the prerendered files exist.
export function resolveRoute(pathname) {
  const path = normalizePath(pathname);
  return { service: servicePages.find((page) => page.path === path) ?? null };
}
