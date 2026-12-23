"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Button, cn } from "@jannyvee/ui";
import { getBagCount, useBagHydrated, useBagStore } from "@/store/bag-store";
import { interactionTransition, motionDurations } from "@/lib/motion";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const items = useBagStore((state) => state.items);
  const setDrawerOpen = useBagStore((state) => state.setDrawerOpen);
  const hydrated = useBagHydrated();
  const bagCount = hydrated ? getBagCount(items) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD3C6] bg-[#FAF7F2]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#1E1714] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-baseline gap-2 font-display text-2xl font-semibold tracking-tight text-[#1E1714]"
        >
          <span>Jannyvee</span>
          <span className="hidden font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#8C6B2F] sm:inline">
            Cosmetics
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:flex md:items-center md:gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-[#9E472A]",
                  active
                    ? "text-[#9E472A] underline decoration-[#9E472A] decoration-2 underline-offset-8"
                    : "text-[#3E342E]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.96 }} transition={interactionTransition}>
          <Button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open bag with ${bagCount} item${bagCount === 1 ? "" : "s"}`}
            variant="outline"
            className="relative h-10 gap-2 border-border bg-card px-3"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums rounded-full bg-primary px-1.5 py-0.5 text-[11px] font-semibold leading-none text-primary-foreground">
              {bagCount}
            </span>
          </Button>
          </motion.div>

          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.96 }} transition={interactionTransition}>
          <Button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            variant="outline"
            size="icon"
            className="md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
      {menuOpen ? (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: motionDurations.fast }}
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#DDD3C6] bg-[#FAF7F2] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#F1EBE1] text-[#9E472A]"
                        : "text-[#1E1714] hover:bg-[#F1EBE1]"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/bag"
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-[#1E1714] hover:bg-[#F1EBE1]"
              >
                View Bag ({bagCount})
              </Link>
            </li>
          </ul>
        </motion.nav>
      ) : null}
      </AnimatePresence>
    </header>
  );
}
