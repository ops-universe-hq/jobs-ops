export const SITE_ORIGIN = "https://jobs-ops.ankit-parekh.dev";
export const SITE_BASE = "";
export const SITE_URL = `${SITE_ORIGIN}${SITE_BASE}`;
export const GITHUB_REPO = "https://github.com/ops-universe-hq/jobs-ops";
export const OG_IMAGE = `${SITE_URL}/assets/img/og-social.png`;

export type SeoMeta = {
  title: string;
  description: string;
  path: string;
};

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
