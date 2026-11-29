"use client";

import { useState } from "react";

export function ExpandableCopy({
  summary,
  more,
  moreLabel,
  lessLabel,
}: {
  summary: React.ReactNode;
  more: React.ReactNode;
  moreLabel: string;
  lessLabel: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="au-thead">
      {summary}
      {open ? more : null}
      <button type="button" className="au-more" onClick={() => setOpen((v) => !v)}>
        {open ? lessLabel : moreLabel}
      </button>
    </div>
  );
}
