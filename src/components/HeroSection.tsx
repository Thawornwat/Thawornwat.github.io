"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowRight, Languages, Mail, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const TRACKED_SECTIONS = [
  "goals",
  "portfolio",
  "skills",
  "education",
  "contact",
] as const;

export function HeroSection() {
  const { locale, toggleLocale, profile, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>("goals");
  const [photoOpen, setPhotoOpen] = useState(false);

  const navItems = [
    { id: "goals", href: "#goals", label: t.nav.goals },
    { id: "portfolio", href: "#portfolio", label: t.nav.portfolio },
    { id: "skills", href: "#skills", label: t.nav.skills },
    { id: "education", href: "#education", label: t.nav.education },
    { id: "contact", href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    function updateActiveSection() {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveId("contact");
        return;
      }

      const threshold = window.innerHeight * 0.38;
      let current: string = TRACKED_SECTIONS[0];

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      setActiveId(current);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!photoOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setPhotoOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photoOpen]);

  return (
    <>
      <aside className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[40%] lg:flex-col lg:justify-between lg:overflow-y-auto lg:py-8">
        <div>
          <button
            type="button"
            onClick={() => setPhotoOpen(true)}
            aria-label={t.hero.zoomPhotoHint}
            className="block aspect-[4/5] w-44 cursor-pointer overflow-hidden rounded-lg border border-white/15 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-200 hover:border-emerald-400/50 sm:w-48"
          >
            <Image
              src={profile.avatarSrc}
              alt={profile.name}
              width={384}
              height={480}
              priority
              className="h-full w-full object-cover object-top"
            />
          </button>

          <div className="mt-4">
            <p className="font-mono text-xs text-zinc-400">
              {profile.year} · ID {profile.studentId}
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1 text-base font-medium text-zinc-300">
              {profile.headline}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              {profile.education.faculty} · {profile.education.major}
              <br />
              {profile.education.institution}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              onClick={() => setActiveId("contact")}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
            >
              <Mail className="h-4 w-4" />
              <span>{t.hero.contactCta}</span>
            </a>
            <a
              href="#portfolio"
              onClick={() => setActiveId("portfolio")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white"
            >
              <span>{t.hero.portfolioCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <nav className="mt-5 hidden lg:block" aria-label="Section navigation">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setActiveId(item.id)}
                      className={`group flex items-center gap-3 py-1 text-xs font-semibold uppercase tracking-widest transition-colors ${
                        isActive ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-200"
                      }`}
                    >
                      <span
                        className={`h-px transition-all ${
                          isActive
                            ? "w-12 bg-emerald-400"
                            : "w-6 bg-zinc-700 group-hover:w-10 group-hover:bg-zinc-400"
                        }`}
                      />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 lg:mt-4">
          <div className="flex items-center gap-4 text-xs font-medium text-zinc-400">
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href={profile.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              Instagram
            </a>
            <a
              href={profile.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              Facebook
            </a>
          </div>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-colors hover:border-white/30 hover:text-white lg:inline-flex"
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{locale === "th" ? "TH" : "EN"}</span>
          </button>
        </div>
      </aside>

      {photoOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setPhotoOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={profile.name}
          >
            <div
              className="relative max-w-md overflow-hidden rounded-lg border border-white/20 bg-white/[0.07] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_24px_64px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPhotoOpen(false)}
                aria-label={t.hero.closePhoto}
                className="absolute top-5 right-5 z-10 cursor-pointer rounded-lg border border-white/15 bg-black/60 p-1.5 text-zinc-200 backdrop-blur-md transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <Image
                src={profile.avatarSrc}
                alt={profile.name}
                width={800}
                height={1060}
                className="max-h-[80vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
