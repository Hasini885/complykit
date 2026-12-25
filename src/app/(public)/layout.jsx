import Link from "next/link";

import { LandingHeader } from "@/components/landing/landing-header";
import { SiteFooter } from "@/components/site-footer";
import { legal } from "@/config/site";

/** Free tools and reference pages open to everyone (see config/public-pages.js). */
export default function PublicLayout({ children }) {
  return (
    <div className="relative isolate min-h-full overflow-x-clip">
      <LandingHeader />
      <main className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        {children}
        <p className="mt-16 text-xs leading-relaxed text-muted-foreground">
          {legal.disclaimer}{" "}
          <Link href="/terms" className="underline underline-offset-4">
            Terms
          </Link>{" "}
          ·{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            Privacy
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
