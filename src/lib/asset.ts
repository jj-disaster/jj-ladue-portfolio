// Prefix for raw <img>/<a> URLs when the site is served from a sub-path
// (e.g. GitHub Pages project sites). next/link handles basePath on its own.
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
