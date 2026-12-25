/**
 * Pages anyone can open without signing in, and that search engines may list.
 * One list for the sign-in check (src/proxy.js), sitemap.xml, robots.txt and
 * the "free tools" links, so a page added here is open, listed and linked.
 */

/** Forms with their own late fee page at /roc-late-fee/<id>. The ids are those of CALC_FORMS and data/forms.js. */
export const LATE_FEE_PAGES = [
  "aoc-4",
  "mgt-7",
  "adt-1",
  "dpt-3",
  "dir-3-kyc",
  "inc-20a",
  "dir-12",
  "mgt-14",
  "pas-3",
  "inc-22",
  "chg-1",
];

export const FREE_TOOLS = [
  {
    href: "/roc-late-fee-calculator",
    title: "ROC late fee calculator",
    description: "Additional fee for AOC-4, MGT-7, ADT-1, DPT-3, DIR-12 and other MCA forms.",
  },
  {
    href: "/roc-due-dates",
    title: "ROC due dates",
    description: "When each MCA and LLP form is due, and what starts the clock.",
  },
  {
    href: "/gst-return-status",
    title: "GST return status for many clients",
    description: "Track GSTR-1 and GSTR-3B for every client in one sheet.",
  },
  {
    href: "/bank-statement-to-excel",
    title: "Bank statement to Excel",
    description: "Convert a bank statement PDF to Excel in your browser.",
  },
  {
    href: "/companies-act-sections",
    title: "Companies Act sections",
    description: "Key sections of the 2013 Act in plain language, with penalties and forms.",
  },
];

/** Change when the public pages' content changes: search engines use it to decide when to look again. */
export const PUBLIC_UPDATED = "2026-12-25";

/** Every page for sitemap.xml. */
export const PUBLIC_PATHS = [
  "/",
  "/compliance-software-for-ca-firms",
  ...FREE_TOOLS.map((t) => t.href),
  ...LATE_FEE_PAGES.map((id) => `/roc-late-fee/${id}`),
  "/privacy",
  "/terms",
];

/** Proves to Bing and others (indexnow.org) that page updates come from this site. Public by design, not a secret. */
export const INDEXNOW_KEY = "2a70a856ef15d167d75d1e724e7ef384";

const OPEN = new Set([...PUBLIC_PATHS, "/robots.txt", "/sitemap.xml", `/${INDEXNOW_KEY}.txt`]);

/** Served without the sign-in service at all, so visitors and crawlers without cookies are never redirected. */
export const isOpenPath = (pathname) => OPEN.has(pathname);
