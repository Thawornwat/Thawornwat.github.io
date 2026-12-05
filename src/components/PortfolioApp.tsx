"use client";

import { Award, CheckCircle2, Code2, GraduationCap, Rocket, Users } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";
import { ContactSection } from "@/components/ContactSection";
import { CyberBackdrop } from "@/components/CyberBackdrop";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveHardSkills } from "@/components/InteractiveHardSkills";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { Navbar } from "@/components/Navbar";
import { ProjectSection } from "@/components/ProjectSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionCard } from "@/components/SectionCard";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";

function PortfolioContent() {
  const { profile, t } = useLanguage();

  return (
    <div className="relative flex min-h-screen flex-col">
      <CyberBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
          <HeroSection />

          <ScrollReveal>
            <InteractiveTerminal />
          </ScrollReveal>

          <ScrollReveal>
            <SectionCard
              id="goals"
              title={t.sections.goalsTitle}
              subtitle="Goals"
              icon={<Rocket className="h-5 w-5" />}
            >
              <ul className="space-y-3">
                {profile.goals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-4 py-3 text-sm leading-relaxed text-zinc-200 sm:text-base"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </ScrollReveal>

          <ScrollReveal>
            <SectionCard
              id="skills"
              title={t.sections.skillsTitle}
              subtitle="Skills"
              icon={<Code2 className="h-5 w-5" />}
            >
              <div className="space-y-8">
                <InteractiveHardSkills groups={profile.hardSkillGroups} />

                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
                    <Users className="h-4 w-4" />
                    {t.sections.softSkillsTitle}
                  </h3>
                  <ul className="grid gap-3 sm:grid-cols-3">
                    {profile.softSkills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-start gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <div>
                          <p className="text-sm font-semibold text-zinc-100">{skill.name}</p>
                          {skill.detail && (
                            <p className="mt-1 text-xs text-zinc-400">{skill.detail}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionCard>
          </ScrollReveal>

          <ScrollReveal>
            <ProjectSection />
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid gap-6 md:grid-cols-2">
              <SectionCard
                id="education"
                title={t.sections.educationTitle}
                subtitle="Education"
                icon={<GraduationCap className="h-5 w-5" />}
              >
                <div className="space-y-2.5 text-sm text-zinc-300">
                  <h3 className="text-base font-bold text-zinc-50">
                    {profile.education.degree}
                  </h3>
                  <p>
                    <span className="font-semibold text-zinc-100">
                      {t.educationLabels.institution}
                    </span>{" "}
                    {profile.education.institution}
                  </p>
                  <p>
                    <span className="font-semibold text-zinc-100">
                      {t.educationLabels.faculty}
                    </span>{" "}
                    {profile.education.faculty}
                  </p>
                  <p>
                    <span className="font-semibold text-zinc-100">
                      {t.educationLabels.major}
                    </span>{" "}
                    {profile.education.major}
                  </p>
                  {profile.education.gpa && (
                    <p className="pt-1">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                        {t.educationLabels.gpa} {profile.education.gpa}
                      </span>
                    </p>
                  )}
                </div>
              </SectionCard>

              <SectionCard
                id="activities"
                title={t.sections.activitiesTitle}
                subtitle="Activities & Honors"
                icon={<Award className="h-5 w-5" />}
              >
                <ul className="space-y-3">
                  {profile.activities.map((activity) => (
                    <li
                      key={activity.title}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-zinc-100">
                          {activity.title}
                        </span>
                        {activity.period && (
                          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
                            {activity.period}
                          </span>
                        )}
                      </div>
                      {activity.detail && (
                        <p className="mt-1 text-zinc-400">{activity.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <ContactSection />
          </ScrollReveal>
        </main>

        <footer className="border-t border-emerald-500/20 bg-zinc-950/90 py-6 text-center text-xs text-zinc-400 backdrop-blur-sm">
          &copy; {profile.copyrightYear} {profile.name}. All rights reserved.
        </footer>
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
