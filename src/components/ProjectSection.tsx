"use client";

import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  CheckCircle2,
  Database,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/data/profile";
import { SectionCard } from "@/components/SectionCard";
import { getSkillVisual } from "@/components/SkillLogo";

function TiltProjectCard({
  project,
  roleLabel,
  viewDetailsLabel,
  visitSiteLabel,
  onSelect,
}: {
  project: ProjectItem;
  roleLabel: string;
  viewDetailsLabel: string;
  visitSiteLabel: string;
  onSelect: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  function handleMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 9;
    const rx = (0.5 - py) * 7;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        backgroundImage: tilt.active
          ? `radial-gradient(380px circle at ${tilt.gx}% ${tilt.gy}%, rgba(16,185,129,0.14), transparent 65%)`
          : undefined,
      }}
      className="group flex flex-col justify-between rounded-xl border border-emerald-500/25 bg-zinc-950/80 p-5 transition-transform duration-200 ease-out hover:border-emerald-400/55 hover:shadow-xl hover:shadow-emerald-950/50"
    >
      <div>
        {project.imageSrc && (
          <div className="relative mb-4 overflow-hidden rounded-lg border border-zinc-800 bg-black">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden"
              >
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  width={1200}
                  height={620}
                  className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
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

        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-zinc-50 transition-colors group-hover:text-emerald-300">
            {project.title}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm shadow-emerald-500/20 transition-colors hover:bg-emerald-400"
              >
                <span>{visitSiteLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/35 transition-colors hover:bg-emerald-500/25"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{viewDetailsLabel}</span>
            </button>
          </div>
        </div>

        <p className="mt-1 text-xs font-semibold text-emerald-400">
          {roleLabel} {project.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => {
            const visual = getSkillVisual(tag);
            return (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/25"
              >
                {visual.renderIcon("h-3.5 w-3.5")}
                <span>{tag}</span>
              </span>
            );
          })}
        </div>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:underline"
          >
            {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

export function ProjectSection() {
  const { profile, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "sql">("overview");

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

  function openProject(project: ProjectItem) {
    setActiveTab("overview");
    setSelectedProject(project);
  }

  return (
    <>
      <SectionCard
        id="portfolio"
        title={t.sections.portfolioTitle}
        subtitle="Portfolio / Projects"
        icon={<FolderGit2 className="h-5 w-5" />}
      >
        <div
          className={
            profile.projects.length === 1
              ? "grid grid-cols-1 gap-4"
              : "grid gap-4 md:grid-cols-2"
          }
        >
          {profile.projects.map((project) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              roleLabel={t.project.roleLabel}
              viewDetailsLabel={t.project.viewDetails}
              visitSiteLabel={t.project.visitSite}
              onSelect={openProject}
            />
          ))}
        </div>
      </SectionCard>

      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-500/35 bg-zinc-950 p-6 shadow-2xl shadow-emerald-950/60"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <h3 id="project-modal-title" className="text-xl font-bold text-zinc-50">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-400">
                    {t.project.roleLabel} {selectedProject.role}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {selectedProject.url && (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                    >
                      <span>{t.project.visitSite}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label={t.project.close}
                    className="cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === "overview"
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-900 text-zinc-300 ring-1 ring-zinc-800 hover:text-emerald-300"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{t.project.tabOverview}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("sql")}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === "sql"
                      ? "bg-emerald-500 text-zinc-950"
                      : "bg-zinc-900 text-zinc-300 ring-1 ring-zinc-800 hover:text-emerald-300"
                  }`}
                >
                  <Database className="h-3.5 w-3.5" />
                  <span>{t.project.tabDatabase}</span>
                </button>
              </div>

              {activeTab === "overview" ? (
                <div className="mt-5 space-y-5">
                  {selectedProject.imageSrc && (
                    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black">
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
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      {t.project.overview}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      {t.project.highlights}
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-lg bg-zinc-900/80 px-3 py-2 text-sm text-zinc-200 ring-1 ring-zinc-800"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      {t.project.architecture}
                    </h4>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3">
                        <p className="text-xs font-medium text-zinc-400">
                          {t.project.frontendLabel}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-zinc-100">
                          {selectedProject.architecture.frontend}
                        </p>
                      </div>
                      <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3">
                        <p className="text-xs font-medium text-zinc-400">
                          {t.project.databaseLabel}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-zinc-100">
                          {selectedProject.architecture.database}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-5">
                  <pre className="overflow-x-auto rounded-xl border border-emerald-500/25 bg-black/80 p-4 font-mono text-xs leading-relaxed text-emerald-300">
                    {selectedProject.sqlPreview}
                  </pre>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
