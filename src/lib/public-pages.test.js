import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { FREE_TOOLS, LATE_FEE_PAGES, PUBLIC_PATHS, isOpenPath } from "@/config/public-pages";
import { allNavItems } from "@/config/navigation";
import { formsById } from "@/data/forms";
import { CALC_FORMS } from "@/lib/late-fee-calculator";
import { lateFeePage } from "@/lib/late-fee-page";

test("every free tool has a page, and every late fee page has its form", () => {
  for (const t of FREE_TOOLS) assert.ok(existsSync(`src/app/(public)${t.href}/page.jsx`), t.href);
  for (const id of LATE_FEE_PAGES) {
    assert.ok(formsById.has(id), id);
    assert.ok(
      CALC_FORMS.some((f) => f.id === id),
      id,
    );
  }
});

test("public pages are open; the app's own pages still need a sign-in", () => {
  for (const p of [...PUBLIC_PATHS, "/robots.txt", "/sitemap.xml"]) assert.ok(isOpenPath(p), p);
  for (const p of [...allNavItems.map((i) => i.href), "/admin/users", "/api/data", "/roc-late-fee/unknown"]) {
    assert.ok(!isOpenPath(p), p);
  }
});

test("robots.txt blocks no page that the sitemap lists", () => {
  const { disallow } = robots().rules;
  const blocked = (path) => disallow.some((d) => (d.endsWith("$") ? path === d.slice(0, -1) : path.startsWith(d)));
  for (const { url } of sitemap()) assert.ok(!blocked(new URL(url).pathname), url);
  assert.ok(blocked("/dashboard") && blocked("/gst") && blocked("/gst/returns") && blocked("/api/data"));
});

test("late fee pages quote the calculator's figures", () => {
  assert.deepEqual(lateFeePage("aoc-4").examples.rows[1], ["30 days", "₹3,300", "₹3,400"]);
  assert.deepEqual(lateFeePage("adt-1").examples.rows[0], ["15 days", "₹600", "₹800"]);
  assert.equal(lateFeePage("dir-3-kyc").examples, null);
  assert.equal(new Set(LATE_FEE_PAGES.map((id) => lateFeePage(id).title)).size, LATE_FEE_PAGES.length);
});
