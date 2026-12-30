import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { navLinks } from "@/lib/site";

export default function Nav({ showHome = false }: { showHome?: boolean }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-10 flex w-full justify-end bg-background/80 p-5 tracking-tight backdrop-blur-xl sm:p-8">
      <nav className="flex flex-row flex-wrap items-center justify-end gap-x-3 gap-y-1 font-mono text-[13px] uppercase tracking-[0.18em] text-muted sm:gap-x-5">
        {showHome ? (
          <Link href="/" className="hover:text-foreground">
            home
          </Link>
        ) : null}
        {navLinks.map(({ label, href }) =>
          href === "/projects" ? (
            <Link key={href} href={href} className="hover:text-foreground">
              {label}
            </Link>
          ) : (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {label}
            </a>
          ),
        )}
        <ThemeToggle />
      </nav>
    </header>
  );
}
