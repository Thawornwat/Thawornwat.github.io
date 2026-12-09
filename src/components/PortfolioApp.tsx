"use client";

import { BackToTop } from "@/components/BackToTop";
import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveHardSkills } from "@/components/InteractiveHardSkills";
import { Navbar } from "@/components/Navbar";
import { ProjectSection } from "@/components/ProjectSection";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";

function PortfolioContent() {
  const { profile, t } = useLanguage();

  return (
    <div id="top" className="relative min-h-screen bg-[#070A09] text-zinc-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-36 left-[-8%] h-[520px] w-[520px] rounded-full bg-emerald-500/[0.16] blur-[120px]" />
        <div className="absolute top-[38%] left-[42%] h-[420px] w-[420px] rounded-full bg-teal-400/[0.10] blur-[130px]" />
        <div className="absolute right-[-6%] bottom-[-10%] h-[480px] w-[480px] rounded-full bg-emerald-600/[0.14] blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:flex lg:justify-between lg:gap-16 lg:px-12">
          <div className="pt-6 lg:contents">
            <HeroSection />
          </div>

          <main className="space-y-16 py-10 sm:space-y-20 sm:py-14 lg:w-[60%] lg:py-16">
            <section id="goals" className="scroll-mt-20 space-y-5">
              <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                <h2 className="text-sm font-semibold tracking-wide text-zinc-100">
                  {t.nav.goals}
                </h2>
                <span className="font-mono text-xs text-zinc-500">About</span>
              </div>

              <div className="space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {profile.goals.map((goal) => (
                  <p key={goal}>{goal}</p>
                ))}
              </div>

              <p className="pt-1 text-xs leading-relaxed text-zinc-400">
                <span className="font-medium text-zinc-300">{t.hero.interestsTitle}: </span>
                {profile.interests.join(" · ")}
              </p>
            </section>

            <ProjectSection />

            <section id="skills" className="scroll-mt-20 space-y-6">
              <InteractiveHardSkills groups={profile.hardSkillGroups} />

              <div className="pt-2">
                <p className="mb-2 text-xs font-medium text-zinc-400">
                  {t.sections.softSkillsTitle}
                </p>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {profile.softSkills.map((skill) => skill.name).join(" · ")}
                </p>
              </div>
            </section>

            <section id="education" className="scroll-mt-20 space-y-5">
              <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                <h2 className="text-sm font-semibold tracking-wide text-zinc-100">
                  {t.nav.education}
                </h2>
                <span className="font-mono text-xs text-zinc-500">Background</span>
              </div>

              <div className="divide-y divide-white/10">
                <div className="grid gap-2 py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                  <div className="font-mono text-xs text-emerald-400">
                    {profile.education.gpa ? `GPA ${profile.education.gpa}` : ""}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-zinc-100">
                      {profile.education.degree}
                    </h3>
                    <p className="text-sm text-zinc-300">
                      {profile.education.institution}
                    </p>
                    <p className="text-sm text-zinc-400">
                      {profile.education.faculty} · {profile.education.major}
                    </p>
                  </div>
                </div>

                {profile.activities.map((activity) => (
                  <div
                    key={activity.title}
                    className="grid gap-2 py-5 sm:grid-cols-[130px_1fr] sm:gap-6"
                  >
                    <div className="font-mono text-xs text-zinc-400">
                      {activity.period}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-zinc-100">
                        {activity.title}
                      </h3>
                      {activity.detail && (
                        <p className="text-sm text-zinc-400">{activity.detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <ContactSection />

            <footer className="border-t border-white/10 pt-8 text-xs text-zinc-500">
              &copy; {profile.copyrightYear} {profile.name}. All rights reserved.
            </footer>
          </main>
        </div>
      </div>

      <BackToTop />
    </div>
  );
}

export function PortfolioApp() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}
