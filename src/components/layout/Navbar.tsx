"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { PRODUCT_GROUPS } from "@/lib/productNav";
import { CTA } from "@/lib/story";

// Six links. Cost is the lead message, so it sits second and opens the measured results.
// "How it works" also opens a panel listing every product page (PRODUCT_GROUPS).
const navLinks = [
  { name: "How it works", href: "/product" },
  { name: "Cost", href: "/product/compute-savings" },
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
  if (path === "/resources/cost-calculator") return "/product/compute-savings";
  return navLinks
    .filter((link) => under(path, link.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const menuButton = useRef<HTMLButtonElement>(null);
  const current = activeHref(pathname);
  const closeMenu = () => setMobileMenuOpen(false);

  // Any navigation closes the menu, including the browser's back and forward buttons.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMobileMenuOpen(false);
    setProductOpen(false);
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
      <div className="relative mx-auto w-full max-w-6xl" onMouseLeave={() => setProductOpen(false)}>
        <div
          className={`flex items-center justify-between gap-4 rounded-full border bg-white py-1.5 pl-5 pr-1.5 transition-colors duration-300 sm:pl-7 ${
            scrolled || mobileMenuOpen ? "border-black/[0.14]" : "border-black/[0.08]"
          }`}
        >
          <Link href="/" onClick={closeMenu} className="group flex shrink-0 items-center" aria-label="QBricks home">
            <Logo height={22} />
          </Link>

          <nav aria-label="Main" className="hidden items-center lg:flex xl:gap-2">
            {navLinks.map((link) => {
              const isActive = link.href === current;
              const hasPanel = link.href === "/product";
              const item = (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onMouseEnter={() => setProductOpen(hasPanel)}
                  onFocus={() => setProductOpen(hasPanel)}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-2.5 text-[0.95rem] font-medium transition-colors xl:px-4 ${
                    isActive ? "text-q-ink" : "text-q-gray-600 hover:text-q-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-q-brand xl:inset-x-4"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </Link>
              );
              if (!hasPanel) return item;
              // The panel sits straight after its link, so the Tab key reaches its links next.
              return (
                <div
                  key={link.name}
                  className="flex"
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setProductOpen(false);
                  }}
                >
                  {item}
                  {productOpen && (
                    <div className="absolute inset-x-0 top-full pt-2">
                      <div className="grid grid-cols-3 gap-x-10 rounded-[1.75rem] border border-black/[0.14] bg-white px-9 py-8 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.18)]">
                        {PRODUCT_GROUPS.map((group) => (
                          <div key={group.title}>
                            <p className="mb-3 border-b border-black/10 pb-3 text-sm text-q-gray-500">{group.title}</p>
                            <ul>
                              {group.links.map((sub) => (
                                <li key={sub.href}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setProductOpen(false)}
                                    aria-current={pathname.replace(/\/$/, "") === sub.href ? "page" : undefined}
                                    className="group -mx-3 block rounded-2xl px-3 py-2.5 transition-colors hover:bg-q-panel focus-visible:bg-q-panel"
                                  >
                                    <span className="block font-display text-lg font-medium tracking-tight text-q-ink group-hover:text-q-brand-deep">{sub.label}</span>
                                    <span className="mt-0.5 block text-sm leading-snug text-q-gray-600">{sub.summary}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href={CTA.href}
              data-cta="Nav: Request a demo"
              className="btn-primary group min-h-[2.5rem] whitespace-nowrap !py-1 !pl-5 !pr-1 text-sm"
            >
              {CTA.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white p-2.5 text-q-ink transition-colors hover:border-black/25 lg:hidden"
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
              className="mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-black/[0.14] bg-white px-6 pb-5 pt-2 lg:hidden"
            >
              <nav aria-label="Main" className="flex flex-col divide-y divide-black/10">
                {navLinks.map((link) => {
                  const isActive = link.href === current;
                  return (
                    <div key={link.name}>
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between py-4 font-display text-xl font-medium tracking-tight transition-colors ${
                          isActive ? "text-q-brand-deep" : "text-q-ink hover:text-q-brand-deep"
                        }`}
                      >
                        {link.name}
                      </Link>
                      {link.href === "/product" && (
                        <ul className="-mt-1 grid grid-cols-2 gap-x-4 pb-4">
                          {PRODUCT_GROUPS.flatMap((group) => group.links)
                            .filter((sub) => sub.href !== "/product" && sub.href !== "/product/compute-savings")
                            .map((sub) => (
                              <li key={sub.href}>
                                <Link href={sub.href} onClick={closeMenu} className="block py-2 text-[0.95rem] text-q-gray-700 hover:text-q-brand-deep">
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </nav>
              <Link
                href={CTA.href}
                onClick={closeMenu}
                data-cta="Mobile nav: Request a demo"
                className="btn-primary mt-4 w-full !justify-between"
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
