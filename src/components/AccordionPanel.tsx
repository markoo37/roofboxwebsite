"use client";

import type { ReactNode } from "react";

type AccordionPanelProps = {
  open: boolean;
  children: ReactNode;
  id?: string;
};

export function AccordionPanel({ open, children, id }: AccordionPanelProps) {
  return (
    <div
      id={id}
      className="accordion-panel"
      data-open={open}
      aria-hidden={!open}
    >
      <div className="accordion-panel-inner">{children}</div>
    </div>
  );
}
