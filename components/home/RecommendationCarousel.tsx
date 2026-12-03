"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Link, useRouter } from "@/i18n/navigation";
import type { Recommendation } from "@/lib/content/types";
import styles from "./Recommendations.module.css";

type Labels = {
  region: string;
  prev: string;
  next: string;
  of: string;
  readFull: string;
  oldSite: string;
  original?: string;
};

/** Drawn, not a text arrow: the site's fonts have no arrow characters, so phones fell back to mismatched system ones. */
const Chevron = ({ flip }: { flip?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={flip ? "-scale-x-100" : undefined}>
    <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * The recommendations section: a row of equal-height cards, always all rendered, so moving between
 * them never changes the section's height. The row scrolls on its own (swipe, trackpad, the arrows,
 * or Tab into a card); the page scroll is never taken over.
 * Quotes stay in English (dir/lang set) on every locale; the full text lives on /recommendations.
 */
export function RecommendationCarousel({
  items,
  indexes,
  labels,
  header,
  footer,
}: {
  items: Recommendation[];
  /** Pre-formatted "01", "02"… in the page's digits. */
  indexes: string[];
  labels: Labels;
  /** The section heading, rendered on the server. */
  header: ReactNode;
  /** The "all recommendations" link under the row. */
  footer: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const router = useRouter();

  // The current card is the one whose leading edge sits at the start of the row. On a wide screen
  // two cards fit, so "most visible" would be ambiguous; at the very end the last card is current.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const style = getComputedStyle(el);
      const rtl = style.direction === "rtl";
      const pad = parseFloat(style.paddingInlineStart);
      const row = el.getBoundingClientRect();
      const atEnd = el.scrollWidth - el.clientWidth - Math.abs(el.scrollLeft) < 2;
      let best = 0;
      let bestGap = Infinity;
      [...el.children].forEach((card, i) => {
        const box = card.getBoundingClientRect();
        const gap = Math.abs(rtl ? box.right - (row.right - pad) : box.left - (row.left + pad));
        if (gap < bestGap) {
          bestGap = gap;
          best = i;
        }
      });
      setActive(atEnd && el.scrollWidth > el.clientWidth ? el.children.length - 1 : best);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items.length]);

  /** How far the row has to scroll for card `i` to sit at its start (never past the end of the row). */
  function offsetOf(el: HTMLElement, i: number) {
    const cards = [...el.children] as HTMLElement[];
    return Math.min(el.scrollWidth - el.clientWidth, Math.abs(cards[i].offsetLeft - cards[0].offsetLeft));
  }

  /** Index of the first card that is aligned to the start when the row is scrolled to its end. */
  function firstAtEnd(el: HTMLElement) {
    const max = el.scrollWidth - el.clientWidth;
    for (let i = 0; i < el.children.length; i++) {
      if (offsetOf(el, i) >= max - 2) return i;
    }
    return el.children.length - 1;
  }

  function goTo(i: number) {
    const el = track.current;
    if (!el) return;
    const target = offsetOf(el, Math.min(items.length - 1, Math.max(0, i)));
    el.scrollTo({ left: (getComputedStyle(el).direction === "rtl" ? -1 : 1) * target, behavior: "smooth" });
  }

  function go(d: number) {
    const el = track.current;
    if (!el) return;
    // Going back from the end: the last cards share one resting position, so step from the first of them.
    goTo((d < 0 ? Math.min(active, firstAtEnd(el)) : active) + d);
  }

  /** A click anywhere on a card (not on its own link) opens it on the recommendations page. */
  function openCard(e: React.MouseEvent, id: string) {
    if (e.defaultPrevented || (e.target as HTMLElement).closest("a,button")) return;
    if (window.getSelection()?.toString()) return; // selecting a quote to copy it
    // Cmd/Ctrl-click: a new tab, like the card's own "read in full" link (which has the right locale prefix).
    const link = e.currentTarget.querySelector<HTMLAnchorElement>("a[href]");
    if ((e.metaKey || e.ctrlKey) && link) return void window.open(link.href, "_blank", "noopener");
    router.push(`/recommendations#${id}`);
  }

  const arrow =
    "flex size-11 items-center justify-center rounded-full border border-ink/25 transition-[color,background-color,border-color,opacity] duration-500 ease-house hover:border-ink hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="recommendations" aria-labelledby="recommendations-title" className={styles.section}>
      {header}

      <div className="mt-(--space-section-sm)" role="region" aria-roledescription="carousel" aria-label={labels.region}>
        <div className="flex items-center justify-between px-gutter" data-reveal>
          <p className="text-label text-muted" aria-live="polite">
            {indexes[active]} {labels.of} {indexes[items.length - 1]}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} disabled={active === 0} aria-label={labels.prev} className={arrow}>
              <span aria-hidden className="inline-flex rtl:-scale-x-100">
                <Chevron />
              </span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={active === items.length - 1}
              aria-label={labels.next}
              className={arrow}
            >
              <span aria-hidden className="inline-flex rtl:-scale-x-100">
                <Chevron flip />
              </span>
            </button>
          </div>
        </div>

        <ul
          ref={track}
          tabIndex={0}
          className="mt-6 flex snap-x snap-mandatory scroll-px-(--page-pad) gap-(--gutter) overflow-x-auto overscroll-x-contain px-gutter pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          data-reveal
          data-lenis-prevent-horizontal
          onFocus={(e) => {
            // Keyboard: tabbing into a card that is not fully on screen brings it to the start of the row.
            const card = e.target.closest<HTMLElement>("li[data-i]");
            const row = track.current;
            if (!card || !row || !e.target.matches(":focus-visible")) return;
            const box = card.getBoundingClientRect();
            const view = row.getBoundingClientRect();
            if (box.left < view.left - 1 || box.right > view.right + 1) goTo(Number(card.dataset.i));
          }}
        >
          {items.map((r, i) => (
            <li
              key={r.id}
              data-i={i}
              aria-roledescription="slide"
              aria-label={`${indexes[i]} ${labels.of} ${indexes[items.length - 1]}`}
              onClick={(e) => openCard(e, r.id)}
              className={`${styles.card} flex w-[min(84vw,38rem)] shrink-0 snap-start flex-col rounded-[3px] border border-hair bg-[color-mix(in_oklab,var(--paper)_70%,white)] p-6 transition-[border-color] duration-500 ease-house hover:border-ink/40 md:p-8`}
            >
              <figure className="flex h-full flex-col">
                <blockquote lang={r.lang} dir={r.lang === "fa" ? "rtl" : "ltr"} className="text-start">
                  <p className="font-display text-[clamp(1.3rem,1.9vw,1.8rem)] leading-[1.15] font-medium tracking-tight">
                    <span aria-hidden className="accent me-1 text-accent">
                      “
                    </span>
                    {r.highlight}
                    <span aria-hidden className="accent text-accent">
                      ”
                    </span>
                  </p>
                  <p className="mt-5 line-clamp-4 leading-relaxed text-ink-soft">{r.paragraphs[0]}</p>
                </blockquote>

                <Link
                  href={`/recommendations#${r.id}`}
                  data-cursor="read"
                  className="text-label mt-5 inline-flex items-center gap-2 self-start hover:text-accent-text"
                >
                  {labels.readFull}
                  <span aria-hidden className="inline-block rtl:-scale-x-100">
                    →
                  </span>
                </Link>

                <figcaption className="mt-auto flex items-center gap-4 pt-8">
                  <Avatar name={r.name} portrait={r.portrait} className="size-14" />
                  <div className="min-w-0 flex-1 text-start" lang="en" dir="ltr">
                    <p className="text-lead font-medium">{r.name}</p>
                    <p className="text-label mt-1 line-clamp-2 leading-relaxed text-muted">{r.headline}</p>
                  </div>
                </figcaption>
                <p className="text-label mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-hair pt-4 text-muted">
                  {r.source === "linkedin" ? (
                    <>
                      {r.relationship ? <span>{r.relationship}</span> : null}
                      {r.date ? <span>· {r.date}</span> : null}
                    </>
                  ) : (
                    <span>{labels.oldSite}</span>
                  )}
                </p>
              </figure>
            </li>
          ))}
        </ul>
        {labels.original ? <p className="text-label mt-4 px-gutter text-muted">{labels.original}</p> : null}
      </div>

      <div className={styles.footer}>{footer}</div>
    </section>
  );
}
