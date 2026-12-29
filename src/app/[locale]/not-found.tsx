"use client";

import { NotFoundBody } from "@/components/site/not-found-body";

// Client component so the 404 boundary doesn't force every route to render dynamically.
export default function NotFound() {
  return (
    <main id="main">
      <NotFoundBody standalone />
    </main>
  );
}
