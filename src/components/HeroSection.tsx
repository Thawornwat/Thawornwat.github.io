"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { GraduationCap, Mail, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { profile, t } = useLanguage();
  const roles = profile.typingRoles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length] ?? "";

    const delay = isDeleting
      ? 26
      : charCount === currentRole.length
        ? 1600
        : 48;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((prev) => prev + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex, roles]);

  const activeText = (roles[roleIndex % roles.length] ?? "").slice(0, charCount);

  return (
    <section
      id="introduction"
      className="scroll-mt-20 overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-zinc-900/95 via-zinc-950/95 to-emerald-950/50 p-6 shadow-xl shadow-black/50 backdrop-blur-sm sm:p-10"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
        <div className="relative shrink-0">
          <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-zinc-900 shadow-lg shadow-emerald-950/60 ring-2 ring-emerald-400/60 sm:h-40 sm:w-40">
            <Image
              src={profile.avatarSrc}
              alt={profile.name}
              width={160}
              height={160}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>
          <span className="mt-3 block text-center text-xs font-semibold tracking-wide text-emerald-400">
            ID: {profile.studentId}
          </span>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/35">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{profile.year}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {profile.name}
          </h1>

          <p className="mt-2 text-base font-medium text-emerald-400 sm:text-lg">
            {profile.headline}
          </p>

          <div
            className="mt-2 flex min-h-7 items-center justify-center gap-2 font-mono text-sm text-zinc-200 md:justify-start"
            aria-live="polite"
          >
            <span className="text-emerald-400">{">"}</span>
            <span>{t.hero.rolePrefix}</span>
            <span className="font-semibold text-emerald-300">
              {activeText}
              <span className="animate-blink-cursor ml-0.5 inline-block h-4 w-2 bg-emerald-400 align-middle" />
            </span>
          </div>

          <dl className="mt-4 grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
            <div className="rounded-xl bg-zinc-900/90 px-3.5 py-2.5 ring-1 ring-zinc-800">
              <dt className="text-xs font-medium text-zinc-400">{t.hero.facultyLabel}</dt>
              <dd className="mt-0.5 font-medium text-zinc-100">
                {profile.education.faculty} • {profile.education.institution}
              </dd>
            </div>
            <div className="rounded-xl bg-zinc-900/90 px-3.5 py-2.5 ring-1 ring-zinc-800">
              <dt className="text-xs font-medium text-zinc-400">{t.hero.majorLabel}</dt>
              <dd className="mt-0.5 font-medium text-zinc-100">
                {profile.education.major}
              </dd>
            </div>
          </dl>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 md:justify-start">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>{t.hero.interestsTitle}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 md:justify-start">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-emerald-200 ring-1 ring-emerald-500/25"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm shadow-emerald-500/20 transition-colors hover:bg-emerald-400"
            >
              <Mail className="h-4 w-4" />
              {t.hero.contactCta}
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/10"
            >
              {t.hero.portfolioCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
