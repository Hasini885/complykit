"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

/** Shown when a page fails to draw. Saved data is not affected. */
export default function ErrorPage({ error, retry }) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center" role="alert">
      <h1 className="font-heading text-2xl font-bold">This page could not be shown</h1>
      <p className="mt-3 text-muted-foreground">Your saved data has not been changed. Try again, or reload the page.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Reload
        </Button>
      </div>
    </main>
  );
}
