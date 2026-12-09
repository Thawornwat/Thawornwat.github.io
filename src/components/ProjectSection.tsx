"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Check, ExternalLink, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/data/profile";
import { GlassCard } from "@/components/GlassCard";
import { getSkillVisual } from "@/components/SkillLogo";

export function ProjectSection() {
  const { profile, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <>
      <section id="portfolio" className="scroll-mt-20 space-y-5">
        <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
          <h2 className="text-sm font-semibold tracking-wide text-zinc-100">
            {t.sections.portfolioTitle}
          </h2>
          <span className="font-mono text-xs text-zinc-500">Featured</span>
        </div>

        <div className="space-y-6">
          {profile.projects.map((project) => (
            <GlassCard key={project.id} className="group p-5 sm:p-6">
              <article>
              {project.imageSrc && (
                <div className="mb-5 overflow-hidden rounded-lg border border-white/10 bg-black">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Image
                        src={project.imageSrc}
                        alt={project.title}
                        width={1200}
                        height={620}
                        className="h-auto w-full object-cover transition-opacity duration-200 group-hover:opacity-95"
                      />
                    </a>
                  ) : (
                    <Image
                      src={project.imageSrc}
                      alt={project.title}
                      width={1200}
                      height={620}
                      className="h-auto w-full object-cover"
                    />
                  )}
                </div>
              )}

              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-zinc-50">
                    {project.title}
                  </h3>
                  <span className="text-xs font-medium text-zinc-400">
                    {project.role}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tags.map((tag) => {
                    const visual = getSkillVisual(tag);
                    return (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      >
                        {visual.renderIcon("h-3.5 w-3.5")}
                        <span>{tag}</span>
                      </span>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                    >
                      <span>{t.project.visitSite}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors hover:border-white/30 hover:bg-white/[0.11] hover:text-white"
                  >
                    <span>{t.project.viewDetails}</span>
                  </button>
                </div>
              </div>
              </article>
            </GlassCard>
          ))}
        </div>
      </section>

      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-white/20 bg-white/[0.07] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_24px_64px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <h3 id="project-modal-title" className="text-xl font-semibold text-zinc-50">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-zinc-400">
                    {t.project.roleLabel} {selectedProject.role}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {selectedProject.url && (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                    >
                      <span>{t.project.visitSite}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label={t.project.close}
                    className="cursor-pointer rounded-lg border border-white/10 p-1.5 text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-6">
                {selectedProject.imageSrc && (
                  <div className="overflow-hidden rounded-lg border border-white/10 bg-black">
                    <Image
                      src={selectedProject.imageSrc}
                      alt={selectedProject.title}
                      width={1200}
                      height={620}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    {t.project.overview}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    {t.project.highlights}
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-zinc-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    {t.project.architecture}
                  </h4>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/10 bg-[#0A0A0B] p-3.5">
                      <p className="text-xs font-medium text-zinc-500">
                        {t.project.frontendLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-zinc-200">
                        {selectedProject.architecture.frontend}
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#0A0A0B] p-3.5">
                      <p className="text-xs font-medium text-zinc-500">
                        {t.project.databaseLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-zinc-200">
                        {selectedProject.architecture.database}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
