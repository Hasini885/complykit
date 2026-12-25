import { site } from "@/config/site";

/** Title, description, canonical address and link preview for a public page. */
export function publicMetadata({ path, title, description, absolute = false }) {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    // The site also answers on www and the vercel.app addresses; this names the one to list.
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title,
      description,
      images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/brand/og.png"] },
  };
}

/** Structured data for a free tool page: the tool itself and where the page sits. */
export function toolJsonLd({ path, title, description }) {
  const url = `${site.url}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: title,
      description,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      inLanguage: "en-IN",
      offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
      publisher: { "@type": "Organization", name: site.name, url: site.url },
    },
    breadcrumbJsonLd(path, title),
  ];
}

export function breadcrumbJsonLd(path, title) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: site.url },
      { "@type": "ListItem", position: 2, name: title, item: `${site.url}${path}` },
    ],
  };
}

export function homeJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      alternateName: "cacompliancetool.com",
      url: site.url,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: site.name,
      description: site.description,
      url: site.url,
      image: `${site.url}/brand/og.png`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
    },
  ];
}
