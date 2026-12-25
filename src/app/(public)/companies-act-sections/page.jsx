import { JsonLd, PublicEnd, PublicTitle } from "@/components/public/public-parts";
import { OFFICIAL_SOURCES } from "@/config/site";
import { sections } from "@/data/sections";
import { allFormsForSection } from "@/lib/cross-links";
import { breadcrumbJsonLd, publicMetadata } from "@/lib/seo";

const page = {
  path: "/companies-act-sections",
  title: "Companies Act 2013 Sections Explained: Penalties and MCA Forms",
  description:
    "Key sections of the Companies Act, 2013 in plain language: what each requires, the penalty for default and the MCA form it leads to.",
};
export const metadata = publicMetadata(page);

export default function CompaniesActSectionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page.path, page.title)} />
      <PublicTitle title="Companies Act, 2013: key sections in plain language">
        What each section asks for, what default costs, and the MCA forms it leads to. These are summaries, not the text
        of the Act.
      </PublicTitle>

      <nav aria-label="Sections" className="flex flex-wrap gap-2">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border px-3 py-1 text-sm hover:border-primary/50">
            {s.number} {s.title}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-6">
        {sections.map((s) => {
          const related = allFormsForSection(s);
          return (
            <article key={s.id} id={s.id} className="scroll-mt-24 rounded-3xl border bg-card p-6 shadow-card">
              <h2 className="font-heading text-xl font-bold">
                Section {s.number}: {s.title}
              </h2>
              <p className="mt-3 leading-relaxed">{s.summary}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                {s.keyPoints.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {s.penalty ? (
                <p className="mt-4 text-sm leading-relaxed">
                  <b>Penalty: {s.penalty.summary}.</b> {s.penalty.detail}
                </p>
              ) : null}
              {related.length > 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">Forms: {related.map((f) => f.code).join(", ")}</p>
              ) : null}
            </article>
          );
        })}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Penalties have been amended several times. Read the current provision on{" "}
        <a
          href={OFFICIAL_SOURCES.indiaCodeAct}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          India Code
        </a>{" "}
        before advising.
      </p>

      <PublicEnd path={page.path}>
        Track the filings these sections require for all your companies, with notices and resolutions ready to download.
      </PublicEnd>
    </>
  );
}
