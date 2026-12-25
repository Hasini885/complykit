import { Faq, JsonLd, PublicEnd, PublicSection, PublicTitle } from "@/components/public/public-parts";
import { BankStatementConverter } from "@/components/tools/bank-statement-converter";
import { publicMetadata, toolJsonLd } from "@/lib/seo";

const page = {
  path: "/bank-statement-to-excel",
  title: "Bank Statement to Excel Converter: Free PDF to Excel",
  description:
    "Convert a bank statement PDF to Excel free, in your browser. Works with password-protected PDFs, and lets you tag each transaction to a ledger. No login.",
};
export const metadata = publicMetadata(page);

const FAQ = [
  {
    q: "Is my bank statement uploaded anywhere?",
    a: "No. The PDF is read by your own browser, and the Excel file is made there too.",
  },
  {
    q: "Can it open a password-protected statement?",
    a: "Yes. Type the PDF's password in the box and it is opened in your browser.",
  },
  {
    q: "Should I check the result?",
    a: "Yes. Banks lay out statements differently, so compare the opening and closing balances with the PDF before you use the figures.",
  },
];

export default function BankStatementToExcelPage() {
  return (
    <>
      <JsonLd data={toolJsonLd(page)} />
      <PublicTitle title="Bank statement PDF to Excel">
        Drop in the PDF, tag transactions to ledgers, and download an Excel workbook. Free, with no login, and the
        statement stays in your browser.
      </PublicTitle>
      <BankStatementConverter />

      <PublicSection title="How to convert a bank statement to Excel">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Download the statement from your bank as a PDF.</li>
          <li>If it is protected, type its password. Then choose or drop the file above.</li>
          <li>Check the transactions, and tag them to ledgers if you need to.</li>
          <li>Download the Excel workbook.</li>
        </ol>
      </PublicSection>
      <PublicSection title="Questions">
        <Faq items={FAQ} />
      </PublicSection>
      <PublicEnd path={page.path}>
        A free account also gives you a GST client register, MCA due dates for every company, a document generator and a
        task manager.
      </PublicEnd>
    </>
  );
}
