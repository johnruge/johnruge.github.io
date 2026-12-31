"use client";

import { useEffect, useState, type MouseEvent } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const sections = ["experience", "projects"];

export default function Nav() {
  const [active, setActive] = useState<string>();

  // Highlight the box being scrolled or, on phones, the section the page has reached.
  useEffect(() => {
    const onScroll = ({ target }: Event) => {
      const box = target instanceof Element && target.closest("section[id]");
      if (box) {
        setActive(box.id);
        return;
      }
      const tops = sections.map(
        (id) => document.getElementById(id)?.getBoundingClientRect().top ?? 0,
      );
      if (tops[0] === tops[1]) return; // side by side, so neither is "reached"
      setActive(sections.findLast((_, i) => tops[i] < innerHeight * 0.4));
    };

    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => document.removeEventListener("scroll", onScroll, { capture: true });
  }, []);

  const goTo = (id: string) => (event: MouseEvent) => {
    const section = document.getElementById(id);
    if (!section || event.metaKey || event.ctrlKey) return;

    event.preventDefault();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduced ? "auto" : "smooth";
    section.scrollIntoView({ behavior, block: "start" });
    section.querySelector("[data-scroller]")?.scrollTo({ top: 0, behavior });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <nav className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted sm:gap-x-5 sm:text-[13px] sm:tracking-[0.18em]">
      {sections.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={goTo(id)}
          aria-current={active === id ? "location" : undefined}
          className="hover:text-foreground aria-[current]:text-foreground"
        >
          {id}
        </a>
      ))}
      <a
        href="https://github.com/johnruge"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-foreground"
      >
        github
      </a>
      <a
        href="/johnruge_resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-foreground"
      >
        resume
      </a>
      <ThemeToggle />
    </nav>
  );
}
