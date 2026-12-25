import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FREE_TOOLS } from "@/config/public-pages";

/** Structured data for search engines; "<" is escaped so no text can close the script. */
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function PublicTitle({ title, children }) {
  return (
    <header className="mb-8 max-w-3xl">
      <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1]">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{children}</p>
    </header>
  );
}

export function PublicSection({ id, title, children }) {
  return (
    <section id={id} className="mt-12 max-w-4xl scroll-mt-24 space-y-3 leading-relaxed">
      <h2 className="font-heading text-2xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function SimpleTable({ head, rows }) {
  return (
    <div className="overflow-x-auto rounded-2xl border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/50">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, r) => (
            <tr key={r} className="border-t align-top">
              {cells.map((cell, i) => (
                <td key={i} className="px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Questions that open on click. The answers are always in the page itself, so search engines can read them. */
export function Faq({ items, className }) {
  return (
    <div className={className ?? "space-y-3"}>
      {items.map((f) => (
        <details key={f.q} className="group rounded-3xl border bg-card px-6 shadow-card">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FreeToolCards({ except }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {FREE_TOOLS.filter((t) => t.href !== except).map((t) => (
        <li key={t.href}>
          <Link
            href={t.href}
            className="block h-full rounded-3xl border bg-card p-5 shadow-card transition-colors hover:border-primary/40"
          >
            <span className="flex items-center gap-2 font-bold">
              {t.title} <ArrowRight className="size-4 text-primary" aria-hidden />
            </span>
            <span className="mt-1.5 block text-sm text-muted-foreground">{t.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** What a free account adds, then the other free tools. */
export function PublicEnd({ path, children }) {
  return (
    <>
      <section className="mt-16 rounded-[2rem] border-2 border-dashed border-primary/25 p-8">
        <h2 className="font-heading text-2xl font-bold tracking-tight">Do this for every client</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{children}</p>
        <Button asChild size="lg" className="mt-6">
          <Link href="/sign-up">
            Create a free account <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Button>
      </section>
      <section className="mt-16">
        <h2 className="mb-5 font-heading text-2xl font-bold tracking-tight">More free tools</h2>
        <FreeToolCards except={path} />
      </section>
    </>
  );
}
