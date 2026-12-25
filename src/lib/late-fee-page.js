import { FEE_RELAXATIONS } from "@/data/fee-relaxations";
import { formsById } from "@/data/forms";
import { formatInr } from "@/lib/fees";
import { calcForm, mcaLateFee, notesFor } from "@/lib/late-fee-calculator";

const DELAYS = [15, 30, 60, 90, 180, 365];
const SECURED = 1_000_000;

/** The rule for a form's late fee in one or two sentences. */
function feeRule(form) {
  switch (form.fee) {
    case "per-day":
      return "The additional fee is ₹100 for each day of delay, with no upper limit, on top of the normal filing fee.";
    case "kyc":
      return "A flat ₹5,000 for each DIN holder, however long the delay. There is no fee when it is filed on time.";
    case "chg":
      return "A multiple of the normal fee plus an ad valorem fee on the amount secured. After 120 days from creation the Registrar cannot register the charge.";
    case "slab-adt":
      return "1 time the normal fee for a delay of up to 15 days, 2 times up to 30 days, 4 times up to 60, 6 times up to 90, 10 times up to 180, and 12 times beyond that.";
    default:
      return "2 times the normal fee for a delay of up to 30 days, 4 times up to 60, 6 times up to 90, 10 times up to 180, and 12 times beyond that.";
  }
}

/** Worked examples, priced by the calculator itself so the page can never disagree with it. */
function examples(form) {
  if (form.fee === "kyc") return null;
  const charge = form.fee === "chg";
  const price = (capital, delayDays) =>
    mcaLateFee({ formId: form.id, capital, delayDays, amountSecured: charge ? SECURED : 0 });
  return {
    note: charge ? `Private company, ${formatInr(SECURED)} secured. Normal fee included.` : "Normal fee included.",
    head: ["Days late", "Capital ₹1,00,000", "Capital ₹10,00,000"],
    rows: DELAYS.filter((d) => !charge || d <= 90).map((d) => [
      `${d} days`,
      formatInr(price(100_000, d).total),
      formatInr(price(1_000_000, d).total),
    ]),
  };
}

/** Everything a /roc-late-fee/<form> page shows, from the site's own form and fee data. */
export function lateFeePage(id) {
  const form = calcForm(id);
  const info = formsById.get(id);
  const rule = feeRule(form);
  const table = examples(form);
  const relaxations = FEE_RELAXATIONS.filter((r) => r.formIds.includes(id));
  return {
    form,
    info,
    rule,
    examples: table,
    relaxations,
    notes: notesFor(id, "private", 60),
    path: `/roc-late-fee/${id}`,
    title: `${form.code} Late Fee Calculator and Due Date`,
    description: `${form.code} (${form.name.toLowerCase()}) due date and late fee, with a free calculator and worked examples. ${form.dueRule}.`,
    faq: [
      { q: `What is the due date for ${form.code}?`, a: `${form.dueRule}.` },
      {
        q: `What is the late fee for ${form.code}?`,
        a: [rule, ...relaxations.map((r) => `${r.summary} (${r.circular}).`)].join(" "),
      },
      { q: `Who files ${form.code}, and why?`, a: `${info.purpose} Legal basis: ${info.section}.` },
    ],
  };
}
