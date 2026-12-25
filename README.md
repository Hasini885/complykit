<p align="center">
  <img src="public/brand/ca-compliance-tool-logo-transparent.png" alt="CA Compliance Tool" width="180" />
</p>

<h1 align="center">CA Compliance Tool</h1>

<p align="center">
  A free compliance workspace for CA and CS practices in India.<br />
  <strong><a href="https://cacompliancetool.com">cacompliancetool.com</a></strong>
</p>

CA Compliance Tool keeps a practice's compliance work in one place: MCA filings and due dates, GST clients and return status, late fees, documents, bank statements and the firm's task list. It replaces the separate Excel sheets most firms use for these.

## Free pages, no account needed

| Page | What it does |
| --- | --- |
| [ROC late fee calculator](https://cacompliancetool.com/roc-late-fee-calculator) | Additional fee for AOC-4, MGT-7, ADT-1, DPT-3, DIR-12 and other MCA forms. Common forms also have their own page, such as [AOC-4](https://cacompliancetool.com/roc-late-fee/aoc-4) |
| [ROC due dates](https://cacompliancetool.com/roc-due-dates) | When each MCA and LLP form is due, and what starts the clock |
| [Companies Act sections](https://cacompliancetool.com/companies-act-sections) | Key sections of the 2013 Act in plain language, with penalties and forms |
| [GST return status](https://cacompliancetool.com/gst-return-status) | How to track GSTR-1 and GSTR-3B for many clients |
| [Bank statement to Excel](https://cacompliancetool.com/bank-statement-to-excel) | How a bank statement PDF becomes a spreadsheet |
| [Choosing compliance software](https://cacompliancetool.com/compliance-software-for-ca-firms) | A guide for CA firms |

## The six tools

Sign in with a free account to use these.

### MCA

- **Dashboard:** post-incorporation and annual filings for every company (AOC-4, MGT-7/7A, ADT-1, DPT-3, INC-20A, DIR-3 KYC, ITR and more), with overdue and upcoming filings and a calendar.
- **Due dates worked out for you** from each company's incorporation date, AGM, financial year and auditor appointment.
- **Company Master Data:** company details, directors, consultant and the special forms that apply.
- **Import from MCA master data:** upload the PDF or Excel file and the company and its directors fill in. Scanned files are read with OCR in the browser. Several files can be uploaded at once.
- **Challan upload:** reads the SRN or acknowledgement number from MCA challans and ITR acknowledgements, finds the matching company and form, and marks it as filed.
- **Director Master and Consultant Master:** each director once by DIN, with their companies and KYC status, and each consultant with their companies.

### GST

- **Client Register:** GSTIN, portal login, registration details and folder for each client.
- **Return Filing Status:** GSTR-1 and GSTR-3B filed or not, month by month, for every client.
- **GST Helper:** a free Chrome extension that fills the GST portal login (you type the captcha) and checks filing status on the public Search Taxpayer page. Install it from the Helper Guide page in the tool.

### Late Fee Calculator

Late fees for ROC forms, including CHG-1 ad valorem fees, and for ITR, with a quick compare.

### Document Generator

Meeting notices, resolutions, DIR-2, DIR-8, MBP-1 and letters, filled in from the company's details and downloaded as Word or PDF.

### Bank Statement to Excel

Converts a bank statement PDF to a spreadsheet and lets you tag each transaction to a ledger.

### Task Manager

Client tasks with assignee, deadline, fee and status, which you can sort, filter and reorder.

## Your data

- **Saved to your account:** your work syncs to private storage and appears on any device you sign in on.
- **Works offline:** install the site as an app, and it opens without internet and saves your changes when you're back online. Signing out clears the data from that device.
- **Yours to take:** export and import everything as one file. Keep your own backups.
- **Documents are read in your browser.** If the site owner turns on the optional AI reader, a scanned PDF that can't be read in the browser can be sent to that AI service.

See the [Privacy Policy](https://cacompliancetool.com/privacy) and [Terms](https://cacompliancetool.com/terms).

## For developers

**Built with** Next.js 16 (App Router), React 19, JavaScript, Tailwind CSS v4, shadcn/ui, Clerk (sign-in) and Vercel with Vercel Blob (hosting and storage). Documents are read with pdf.js, Tesseract.js and read-excel-file, and created with docx, jsPDF and write-excel-file.

### Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

| Variable | Needed for |
| --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Sign-in (required). Use Clerk **development** keys locally: live keys only work on the live domain |
| `BLOB_READ_WRITE_TOKEN` | Saving account data to Vercel Blob |
| `ADMIN_EMAILS` | Optional: comma-separated emails that can open the admin page |
| `GEMINI_API_KEY` or `ANTHROPIC_API_KEY` | Optional: AI reader for scanned PDFs. `GEMINI_MODEL` changes the Gemini model |
| `KIT_API_KEY`, `KIT_FORM_ID` | Optional: deadline alerts sign-up |

Never commit `.env.local` or any key.

### Check a change

```bash
npm run lint
npm test
npm run build
```

A push to `master` deploys to the live site, so run all three first. After editing the extension, run `npm run zip:extension` to rebuild its download.

### Where things are

| Folder | Contents |
| --- | --- |
| `src/app/(app)` | The tools, behind sign-in |
| `src/app/(public)` | The free pages |
| `src/app/api` | Account data, PDF reading, email sign-up and billing (subscriptions are switched off) |
| `src/components` | Screens and shared parts |
| `src/config` | Site name, menus and the list of public pages |
| `src/data` | Forms, fees, sections and due dates |
| `src/lib` | Calculations and file reading, with their tests |
| `extensions/gst-helper` | Source of the GST Helper extension |

To add a public page, list it in `src/config/public-pages.js`. That opens it without sign-in and adds it to the sitemap.

## Disclaimer

CA Compliance Tool gives general information only and is not legal or professional advice. Fees, forms and due dates change often. Always check them against the Companies Act, the GST law, the Rules and the official MCA and GST portals.

© 2026 CA Compliance Tool. All rights reserved.
