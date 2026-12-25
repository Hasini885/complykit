import Link from "next/link";

import { LateFeeEmbed } from "@/components/public/late-fee-embed";
import { Faq, JsonLd, PublicEnd, PublicSection, PublicTitle, SimpleTable } from "@/components/public/public-parts";
import { LATE_FEE_PAGES } from "@/config/public-pages";
import { LAW_UPDATED } from "@/config/navigation";
import { FEE_RELAXATIONS } from "@/data/fee-relaxations";
import { ADDITIONAL_FEE_SLABS, NORMAL_FEE_BANDS, PER_DAY_FEE, formatInr } from "@/lib/fees";
import { calcForm } from "@/lib/late-fee-calculator";
import { publicMetadata, toolJsonLd } from "@/lib/seo";

const page = {
  path: "/roc-late-fee-calculator",
  title: "ROC Late Fee Calculator: AOC-4, MGT-7, ADT-1, DPT-3",
  description:
    "Free ROC late fee calculator for India. Work out the MCA additional fee for AOC-4, MGT-7/7A, ADT-1, DPT-3, DIR-12, PAS-3, CHG-1 and more from your dates. No login.",
};
export const metadata = publicMetadata(page);

const FAQ = [
  {
    q: "What is the late fee for AOC-4 and MGT-7?",
    a: `${formatInr(PER_DAY_FEE)} for every day of delay, for each form, with no upper limit, on top of the normal filing fee. A circular can waive it for a particular year.`,
  },
  {
    q: "How is the late fee for other ROC forms worked out?",
    a: "As a multiple of the form's normal fee, from 2 times for a delay of up to 30 days to 12 times beyond 180 days. The normal fee depends on the company's nominal share capital. ADT-1 pays 1 time for the first 15 days.",
  },
  {
    q: "Is the additional fee the same as a penalty?",
    a: "No. The additional fee is paid with the form when it is filed late. A penalty under the Companies Act is separate and is levied by adjudication.",
  },
  {
    q: "Does a small company or OPC pay a lower late fee?",
    a: "The filing fee and additional fee are the same. Charge forms have lower rates for them, and Section 446B halves penalties.",
  },
];

export default function RocLateFeeCalculatorPage() {
  return (
    <>
      <JsonLd data={toolJsonLd(page)} />
      <PublicTitle title="ROC late fee calculator">
        Pick the form, enter the dates, and see the normal fee, the additional fee and the total. Free, with no login.
      </PublicTitle>
      <LateFeeEmbed />

      <PublicSection title="Late fee by form">
        <ul className="grid gap-2 sm:grid-cols-2">
          {LATE_FEE_PAGES.map((id) => (
            <li key={id}>
              <Link href={`/roc-late-fee/${id}`} className="text-primary underline underline-offset-4">
                {calcForm(id).code} late fee
              </Link>{" "}
              <span className="text-sm text-muted-foreground">{calcForm(id).name}</span>
            </li>
          ))}
        </ul>
      </PublicSection>

      <PublicSection title="Fee relaxations by circular">
        <ul className="list-disc space-y-2 pl-5">
          {FEE_RELAXATIONS.map((r) => (
            <li key={r.id}>
              {r.summary}. <span className="text-sm text-muted-foreground">{r.circular}</span>
            </li>
          ))}
        </ul>
      </PublicSection>

      <PublicSection title="Additional fee table">
        <p>
          AOC-4 and MGT-7/7A pay {formatInr(PER_DAY_FEE)} a day. Charge forms and an increase in authorised capital have
          their own schedules. Other company forms pay a multiple of the normal fee:
        </p>
        <SimpleTable
          head={["Delay", "Additional fee"]}
          rows={ADDITIONAL_FEE_SLABS.map((s) => [s.label, `${s.multiple} times the normal fee`])}
        />
      </PublicSection>

      <PublicSection title="Normal filing fee by share capital">
        <SimpleTable
          head={["Nominal share capital", "Normal fee per form"]}
          rows={NORMAL_FEE_BANDS.map((b) => [b.label, formatInr(b.fee)])}
        />
        <p className="text-sm text-muted-foreground">
          Rules last updated {LAW_UPDATED}. Check the fee shown on the MCA portal before you pay.
        </p>
      </PublicSection>

      <PublicSection title="Questions">
        <Faq items={FAQ} />
      </PublicSection>

      <PublicEnd path={page.path}>
        Add your companies once and see every post-incorporation and annual filing that is due, with its due date worked
        out from each company&apos;s own AGM.
      </PublicEnd>
    </>
  );
}
