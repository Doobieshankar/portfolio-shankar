"use client";

import { Toaster as Sonner } from "sonner";

const Toaster = (props) => (
  <Sonner
    theme="dark"
    className="toaster group"
    style={{
      "--normal-bg": "var(--surface)",
      "--normal-text": "var(--foreground)",
      "--normal-border": "var(--border)",
    }}
    {...props}
  />
);

export { Toaster };
