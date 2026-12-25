import Link from "next/link";
import { notFound } from "next/navigation";

import { LateFeeEmbed } from "@/components/public/late-fee-embed";
import { Faq, JsonLd, PublicEnd, PublicSection, PublicTitle, SimpleTable } from "@/components/public/public-parts";
import { LATE_FEE_PAGES } from "@/config/public-pages";
import { LAW_UPDATED } from "@/config/navigation";
import { calcForm } from "@/lib/late-fee-calculator";
import { lateFeePage } from "@/lib/late-fee-page";
import { publicMetadata, toolJsonLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => LATE_FEE_PAGES.map((form) => ({ form }));

export async function generateMetadata({ params }) {
  const { form } = await params;
  return LATE_FEE_PAGES.includes(form) ? publicMetadata(lateFeePage(form)) : {};
}

export default async function FormLateFeePage({ params }) {
  const { form: id } = await params;
  if (!LATE_FEE_PAGES.includes(id)) notFound();
  const page = lateFeePage(id);
  const { form, info } = page;

  return (
    <>
      <JsonLd data={toolJsonLd(page)} />
      <PublicTitle title={`${form.code} late fee and due date`}>
        {form.name}. Due: {form.dueRule.charAt(0).toLowerCase() + form.dueRule.slice(1)}. {page.rule}
      </PublicTitle>

      {page.relaxations.map((r) => (
        <p key={r.id} className="mb-6 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-4 text-sm">
          <b>{r.summary}.</b> {r.circular}
        </p>
      ))}

      <LateFeeEmbed formId={id} />

      {page.examples ? (
        <PublicSection title={`${form.code} late fee examples`}>
          <SimpleTable head={page.examples.head} rows={page.examples.rows} />
          <p className="text-sm text-muted-foreground">
            {page.examples.note} Any waiver by circular is not applied in this table.
          </p>
        </PublicSection>
      ) : null}

      <PublicSection title={`What ${form.code} is for`}>
        <p>{info.purpose}</p>
        <p>
          <b>What starts the clock:</b> {info.trigger}.
        </p>
        <p>
          <b>Legal basis:</b> {info.section}.
        </p>
      </PublicSection>

      <PublicSection title="Watch out for">
        <p>{info.watchOut}</p>
        {page.notes.length > 0 ? (
          <ul className="list-disc space-y-2 pl-5">
            {page.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
        <p className="text-sm text-muted-foreground">
          Rules last updated {LAW_UPDATED}. Confirm on the{" "}
          <a href={info.mcaUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            MCA portal
          </a>{" "}
          before you file.
        </p>
      </PublicSection>

      <PublicSection title="Questions">
        <Faq items={page.faq} />
      </PublicSection>

      <PublicSection title="Late fee for other forms">
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          {LATE_FEE_PAGES.filter((x) => x !== id).map((x) => (
            <Link key={x} href={`/roc-late-fee/${x}`} className="text-primary underline underline-offset-4">
              {calcForm(x).code}
            </Link>
          ))}
          <Link href="/roc-late-fee-calculator" className="text-primary underline underline-offset-4">
            All ROC forms
          </Link>
        </p>
      </PublicSection>

      <PublicEnd path={page.path}>
        Keep every company, its directors and its filings in one place, and see which forms are due before a late fee
        starts.
      </PublicEnd>
    </>
  );
}
