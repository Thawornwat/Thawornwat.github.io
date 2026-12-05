"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "#introduction", label: "แนะนำตัว" },
  { href: "#goals", label: "เป้าหมาย" },
  { href: "#skills", label: "ทักษะ" },
  { href: "#portfolio", label: "ผลงาน" },
  { href: "#education", label: "การศึกษา" },
  { href: "#activities", label: "กิจกรรม" },
  { href: "#contact", label: "ติดต่อ" },
];

interface NavbarProps {
  brandName: string;
}

export function Navbar({ brandName }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-500/20 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#introduction"
          className="flex items-center gap-2 text-base font-bold tracking-tight text-zinc-50 transition-colors hover:text-emerald-400"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          <span>{brandName}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="เมนูหลัก">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-emerald-500/10 hover:text-emerald-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-300 transition-colors hover:bg-emerald-500/10 hover:text-emerald-400 md:hidden"
          aria-expanded={menuOpen}
          aria-label="สลับเมนูนำทาง"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-emerald-500/20 bg-zinc-950 px-4 py-3 md:hidden"
          aria-label="เมนูมือถือ"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-emerald-500/10 hover:text-emerald-400"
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
