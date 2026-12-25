import Link from "next/link";

import { FreeToolCards } from "@/components/public/public-parts";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <h1 className="font-heading text-3xl font-bold tracking-tight">This page does not exist</h1>
      <p className="mt-3 text-muted-foreground">The link may be old or mistyped.</p>
      <div className="mt-6 mb-12 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/dashboard">Open your dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Home page</Link>
        </Button>
      </div>
      <FreeToolCards />
    </main>
  );
}
