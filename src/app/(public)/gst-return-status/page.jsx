import { Faq, JsonLd, PublicEnd, PublicSection, PublicTitle, SimpleTable } from "@/components/public/public-parts";
import { publicMetadata, toolJsonLd } from "@/lib/seo";

const page = {
  path: "/gst-return-status",
  title: "GST Return Status for Multiple Clients: GSTR-1 and GSTR-3B Tracker",
  description:
    "Track GSTR-1 and GSTR-3B filing status for all your GST clients in one sheet, month by month. Free for CA firms and tax practitioners in India.",
};
export const metadata = publicMetadata(page);

const FAQ = [
  {
    q: "Can I check many GSTINs without typing each one?",
    a: "Yes. The free GST Helper for Chrome opens the public Search Taxpayer page for each client and fills in the GSTIN. You type the captcha, and it reads the filing table and brings the status back to your sheet.",
  },
  {
    q: "Does it log in to the GST portal for me?",
    a: "No. It can fill in the user name and password for a client you open, but you type every captcha and press Login yourself.",
  },
  {
    q: "What about clients who file quarterly?",
    a: "Mark a return as Quarterly for QRMP clients, or N/A where it does not apply. Both count as nothing pending for the month.",
  },
  {
    q: "Can I bring my existing client list?",
    a: "Yes. Copy the rows from Excel and paste them into the register.",
  },
];

export default function GstReturnStatusPage() {
  return (
    <>
      <JsonLd data={toolJsonLd(page)} />
      <PublicTitle title="GST return status for all your clients">
        One sheet for the month: every client, GSTR-1 and GSTR-3B, filed or not. Free for CA firms and tax
        practitioners.
      </PublicTitle>

      <PublicSection title="How it works">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Create a free account and paste your GST clients from Excel into the Client Register.</li>
          <li>Open Return Filing Status. It starts on the month being filed now.</li>
          <li>Mark each return, or press Check all to read the statuses from the GST portal with the GST Helper.</li>
          <li>Filter to Not Filed, assign the work, and download the list to Excel.</li>
        </ol>
      </PublicSection>

      <PublicSection title="Monthly due dates it tracks">
        <SimpleTable
          head={["Return", "Due for monthly filers"]}
          rows={[
            ["GSTR-1", "11th of the next month"],
            ["GSTR-3B", "20th of the next month"],
          ]}
        />
        <p className="text-sm text-muted-foreground">
          QRMP filers have different dates, and dates are sometimes extended by notification. Check the GST portal.
        </p>
      </PublicSection>

      <PublicSection title="Questions">
        <Faq items={FAQ} />
      </PublicSection>

      <PublicEnd path={page.path}>
        Paste in your client list and see which GSTR-1 and GSTR-3B returns are still pending this month.
      </PublicEnd>
    </>
  );
}
