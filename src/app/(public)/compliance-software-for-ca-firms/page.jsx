import Link from "next/link";

import { Faq, JsonLd, PublicEnd, PublicSection, PublicTitle, SimpleTable } from "@/components/public/public-parts";
import { site } from "@/config/site";
import { breadcrumbJsonLd, publicMetadata } from "@/lib/seo";

const page = {
  path: "/compliance-software-for-ca-firms",
  title: "How to Choose Compliance Software for a CA Firm in India",
  description:
    "What a CA firm in India should look for in compliance software: GST status, ROC due dates, late fees, tasks and data safety, and when a free tool is enough.",
};
export const metadata = publicMetadata(page);

const FAQ = [
  {
    q: "Is there free compliance software for CA firms?",
    a: `Yes. ${site.name} is free to use at the moment and covers GST return status, MCA due dates, late fees, bank statements, documents and tasks. Several paid products also have a free tier, usually with a limit on clients or users.`,
  },
  {
    q: "Can compliance software file returns for me?",
    a: `Some products file through approved providers. ${site.name} does not: it tracks what is due and prepares your work, and you file on the government portal.`,
  },
  {
    q: "Is a spreadsheet enough?",
    a: "For a handful of clients, often yes. It starts to fail when due dates depend on each company's AGM, when several people update the same list, or when nobody notices a missed row.",
  },
];

export default function ChooseSoftwarePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page.path, page.title)} />
      <PublicTitle title="How to choose compliance software for a CA firm">
        Start with the work that causes missed dates in your office, then pick the simplest tool that covers it. Most
        firms need a tracker first and automation later.
      </PublicTitle>

      <PublicSection title="Which kind of tool do you need?">
        <SimpleTable
          head={["Your main problem", "What to look for"]}
          rows={[
            ["Not knowing which clients' GSTR-1 or GSTR-3B is pending", "A monthly status sheet for all GSTINs"],
            ["ROC forms missed after an AGM or appointment", "Due dates worked out from each company's own events"],
            ["Work lost between staff members", "Tasks with an assignee, a deadline and a status"],
            ["Matching GSTR-2B with purchases", "A dedicated GST reconciliation product"],
            ["Preparing TDS or income tax returns", "Return preparation software"],
            ["Billing, attendance and a client portal", "A full practice management system"],
          ]}
        />
      </PublicSection>

      <PublicSection title="Checks before you put client data in">
        <ul className="list-disc space-y-2 pl-5">
          <li>Where is the data stored, and who can read it?</li>
          <li>Can you export everything, and in a format you can open without the product?</li>
          <li>How are government portal passwords kept? Avoid sharing them where you do not have to.</li>
          <li>When were the due dates and fee rules last updated?</li>
          <li>What does it cost once the free tier&apos;s client or user limit is reached?</li>
        </ul>
      </PublicSection>

      <PublicSection title={`Where ${site.name} fits`}>
        <p>
          We make {site.name}, so read this part with that in mind. It suits small and mid-sized practices that want GST
          status, MCA compliance and tasks in one free place, in sheets that work like Excel.
        </p>
        <p>
          It does not reconcile GSTR-2B, prepare TDS or income tax returns, file on the portals, or handle billing and
          attendance. If those are your main need, choose a product built for them.
        </p>
        <p>
          You can try it without an account: the{" "}
          <Link href="/roc-late-fee-calculator" className="text-primary underline underline-offset-4">
            ROC late fee calculator
          </Link>
          ,{" "}
          <Link href="/roc-due-dates" className="text-primary underline underline-offset-4">
            ROC due dates
          </Link>{" "}
          and{" "}
          <Link href="/bank-statement-to-excel" className="text-primary underline underline-offset-4">
            bank statement converter
          </Link>{" "}
          are open to everyone.
        </p>
      </PublicSection>

      <PublicSection title="Questions">
        <Faq items={FAQ} />
      </PublicSection>

      <PublicEnd path={page.path}>
        Paste in a few clients and see whether it fits the way your office works before you move everyone.
      </PublicEnd>
    </>
  );
}
