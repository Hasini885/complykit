import { PUBLIC_PATHS, PUBLIC_UPDATED } from "@/config/public-pages";
import { site } from "@/config/site";

export default function sitemap() {
  return PUBLIC_PATHS.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}`, lastModified: PUBLIC_UPDATED }));
}
