"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CTA } from "@/lib/story";

// Six plain links, no menus. Cost is the lead message, so it sits second.
const navLinks = [
  { name: "How it works", href: "/product" },
  { name: "Cost", href: "/resources/cost-calculator" },
  { name: "EOS", href: "/eos" },
  { name: "Use cases", href: "/solutions" },
  { name: "Resources", href: "/resources" },
  { name: "About", href: "/about" },
];

// Pages that live under another address but belong to "How it works": the platform pages.
const HOW_IT_WORKS_ALSO = ["/integrations", "/resources/qbricks-"];

const under = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

/** The one nav link to light for this address: the longest matching link, so only one is ever active. */
function activeHref(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (HOW_IT_WORKS_ALSO.some((prefix) => path.startsWith(prefix))) return "/product";
  return navLinks
    .filter((link) => under(path, link.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const menuButton = useRef<HTMLButtonElement>(null);
  const current = activeHref(pathname);
  const closeMenu = () => setMobileMenuOpen(false);

  // Any navigation closes the menu, including the browser's back and forward buttons.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // While the menu is open: the page behind does not scroll, Escape closes it and returns focus
  // to the button, and widening the window to the desktop layout closes it.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4">
      <div className="mx-auto w-full max-w-6xl">
        <div
          className={`flex items-center justify-between gap-4 rounded-full border px-3 py-2 pl-5 transition-all duration-300 sm:pl-6 ${
            scrolled || mobileMenuOpen
              ? "border-black/10 bg-white/70 shadow-[0_6px_24px_rgba(0,0,0,0.08)] backdrop-blur-2xl"
              : "border-black/[0.06] bg-black/[0.03] backdrop-blur-xl"
          }`}
        >
          <Link href="/" onClick={closeMenu} className="group flex shrink-0 items-center" aria-label="QBricks home">
            <Logo height={22} className="transition-transform group-hover:scale-[1.03]" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {navLinks.map((link) => {
              const isActive = link.href === current;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors xl:px-4 ${
                    isActive ? "text-q-ink" : "text-q-gray-600 hover:text-q-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 -z-10 rounded-full border border-q-brand/50 bg-q-brand/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href={CTA.href}
              data-cta="Nav: Request a demo"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-q-brand px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-q-brand-deep"
            >
              {CTA.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-full border border-black/10 bg-black/[0.05] p-2.5 text-q-ink lg:hidden"
            ref={menuButton}
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              id="mobile-menu"
              className="mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-black/10 bg-white/95 p-4 backdrop-blur-2xl lg:hidden"
            >
              <nav aria-label="Main" className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = link.href === current;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={`rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
                        isActive ? "bg-black/[0.06] text-q-ink" : "text-q-gray-700 hover:bg-black/[0.04] hover:text-q-ink"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
              <Link
                href={CTA.href}
                onClick={closeMenu}
                data-cta="Mobile nav: Request a demo"
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-q-brand px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-q-brand-deep"
              >
                {CTA.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
