"use client";

import { useState } from "react";

export function CopyEmail({ email, label, copiedLabel }: { email: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="pill pill-outline text-label"
      aria-live="polite"
      data-cursor={copied ? "copied" : "copy"}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
