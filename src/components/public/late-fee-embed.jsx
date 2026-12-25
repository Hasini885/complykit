"use client";

import * as React from "react";

import { LateFeeTool } from "@/components/tools/late-fee-tool";

const never = () => () => {};

/**
 * The calculator on a public page. It starts from today's date, which a page
 * built earlier cannot know, so it is drawn in the browser; the space is held
 * for it meanwhile so the page does not jump.
 */
export function LateFeeEmbed({ formId }) {
  const inBrowser = React.useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  if (!inBrowser)
    return <div className="min-h-[60rem] rounded-3xl border bg-muted/20 lg:min-h-[44rem]" aria-busy="true" />;
  return <LateFeeTool initialForm={formId} />;
}
