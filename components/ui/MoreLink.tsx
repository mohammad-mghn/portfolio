import clsx from "clsx";
import { Link } from "@/i18n/navigation";

/** The "more →" pill every homepage section ends with, pointing at that section's own page. */
export function MoreLink({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <Link
      href={href}
      className={clsx(
        "pill pill-outline text-label",
        className,
      )}
      data-reveal
      data-cursor="go"
    >
      {label}
      <span aria-hidden className="rtl:-scale-x-100">
        →
      </span>
    </Link>
  );
}
