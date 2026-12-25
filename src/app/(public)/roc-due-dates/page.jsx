import Link from "next/link";

import { JsonLd, PublicEnd, PublicSection, PublicTitle, SimpleTable } from "@/components/public/public-parts";
import { LATE_FEE_PAGES } from "@/config/public-pages";
import { LAW_UPDATED } from "@/config/navigation";
import { FEE_RELAXATIONS } from "@/data/fee-relaxations";
import { FORM_CATEGORIES, formsByCategory } from "@/data/forms";
import { breadcrumbJsonLd, publicMetadata } from "@/lib/seo";

const page = {
  path: "/roc-due-dates",
  title: "ROC Due Dates: MCA Compliance Calendar for Companies and LLPs",
  description:
    "Due dates for AOC-4, MGT-7, ADT-1, DPT-3, MSME-1, DIR-3 KYC, INC-20A, LLP Form 8 and Form 11 and other MCA forms, with what starts the clock for each.",
};
export const metadata = publicMetadata(page);

const FormCode = ({ form }) =>
  LATE_FEE_PAGES.includes(form.id) ? (
    <Link href={`/roc-late-fee/${form.id}`} className="font-semibold text-primary underline underline-offset-4">
      {form.code}
    </Link>
  ) : (
    <b>{form.code}</b>
  );

export default function RocDueDatesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page.path, page.title)} />
      <PublicTitle title="ROC due dates for companies and LLPs">
        Many MCA forms run from an event, such as the AGM or an allotment, rather than a fixed date. This is when each
        one is due and what starts the clock.
      </PublicTitle>

      <PublicSection title="Current extensions and relaxations">
        <ul className="list-disc space-y-2 pl-5">
          {FEE_RELAXATIONS.map((r) => (
            <li key={r.id}>
              {r.summary}. <span className="text-sm text-muted-foreground">{r.circular}</span>
            </li>
          ))}
        </ul>
      </PublicSection>

      {FORM_CATEGORIES.map((category) => (
        <PublicSection key={category} title={category}>
          <SimpleTable
            head={["Form", "What it is", "Starts from", "Due"]}
            rows={formsByCategory(category).map((f) => [
              <FormCode key={f.id} form={f} />,
              f.name,
              f.trigger,
              f.deadline,
            ])}
          />
        </PublicSection>
      ))}
      <p className="mt-6 text-sm text-muted-foreground">
        Rules last updated {LAW_UPDATED}. Confirm on the MCA portal before you file.
      </p>

      <PublicEnd path={page.path}>
        Enter each company&apos;s incorporation and AGM dates once, and its due dates are worked out for you on one
        calendar.
      </PublicEnd>
    </>
  );
}
