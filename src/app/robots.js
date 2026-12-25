import { allNavItems } from "@/config/navigation";
import { site } from "@/config/site";

/**
 * Crawlers skip the pages that need a sign-in. Each is matched exactly ("$")
 * plus its sub-pages: a plain "/gst" would also block /gst-return-status.
 */
export default function robots() {
  const hrefs = [...new Set(allNavItems.map((i) => i.href))];
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", ...hrefs.flatMap((h) => [`${h}$`, `${h}/`])] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
