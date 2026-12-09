"use client";

import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const { locale, toggleLocale, profile, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { href: "#goals", label: t.nav.goals },
    { href: "#portfolio", label: t.nav.portfolio },
    { href: "#skills", label: t.nav.skills },
    { href: "#education", label: t.nav.education },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(pct);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-white/[0.03] backdrop-blur-xl lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none">
      <div
        className="fixed top-0 left-0 z-50 h-0.5 bg-emerald-500 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-6 lg:hidden">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-emerald-400"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md transition-colors hover:border-white/25 hover:text-zinc-100"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{locale === "th" ? "TH" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 p-1.5 text-zinc-300 transition-colors hover:text-zinc-100"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-white/10 bg-[#0B0E0D]/95 px-6 py-3 backdrop-blur-xl lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-emerald-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
