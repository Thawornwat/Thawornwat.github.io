"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Code2, Database, Globe, Smartphone, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { HardSkillGroup } from "@/data/profile";
import { getSkillVisual } from "@/components/SkillLogo";

interface FloatingSkillParticle {
  id: number;
  skill: string;
  x: number;
  y: number;
  dx1: number;
  dy1: number;
  dx2: number;
  dy2: number;
  dx3: number;
  dy3: number;
  rot1: number;
  rot2: number;
  rot3: number;
  duration: number;
}

function getSkillGroupIcon(category: string): ReactNode {
  if (category.includes("Database")) return <Database className="h-4 w-4" />;
  if (category.includes("เว็บไซต์") || category.includes("Web")) return <Globe className="h-4 w-4" />;
  if (category.includes("Mobile")) return <Smartphone className="h-4 w-4" />;
  return <Code2 className="h-4 w-4" />;
}

interface InteractiveHardSkillsProps {
  groups: HardSkillGroup[];
}

export function InteractiveHardSkills({ groups }: InteractiveHardSkillsProps) {
  const { t } = useLanguage();
  const [particles, setParticles] = useState<FloatingSkillParticle[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  function spawnSkillBurst(skill: string, event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const originX = event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
    const originY = event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;

    const id = nextIdRef.current++;
    const driftSign = id % 2 === 0 ? 1 : -1;
    const spreadX = ((id * 17) % 44) - 22;
    const duration = 1850;

    const particle: FloatingSkillParticle = {
      id,
      skill,
      x: originX,
      y: originY,
      dx1: spreadX * 0.45,
      dy1: -44,
      dx2: spreadX + driftSign * 36,
      dy2: -115,
      dx3: spreadX * 1.1 - driftSign * 28,
      dy3: -185,
      rot1: driftSign * 7,
      rot2: -driftSign * 10,
      rot3: driftSign * 5,
      duration,
    };

    setParticles((prev) => [...prev.slice(-14), particle]);

    const timerId = window.setTimeout(() => {
      setParticles((prev) => prev.filter((item) => item.id !== id));
    }, duration + 80);
    timersRef.current.push(timerId);
  }

  return (
    <>
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-emerald-400">
            <Code2 className="h-4 w-4" />
            {t.sections.hardSkillsTitle}
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/25">
            <Sparkles className="h-3 w-3" />
            {t.sections.hardSkillsHint}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {groups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4"
            >
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-100">
                <span className="text-emerald-400">
                  {getSkillGroupIcon(group.category)}
                </span>
                <span>{group.category}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const visual = getSkillVisual(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={(e) => spawnSkillBurst(skill, e)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30 transition-all hover:-translate-y-0.5 hover:bg-emerald-500/20 hover:text-emerald-200 hover:shadow-md hover:shadow-emerald-500/15 active:scale-95 sm:text-sm"
                    >
                      {visual.renderIcon("h-4 w-4 shrink-0")}
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {particles.length > 0 &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
            aria-hidden="true"
          >
            {particles.map((particle) => {
              const visual = getSkillVisual(particle.skill);
              const style = {
                left: `${particle.x}px`,
                top: `${particle.y}px`,
                "--dx1": `${particle.dx1}px`,
                "--dy1": `${particle.dy1}px`,
                "--dx2": `${particle.dx2}px`,
                "--dy2": `${particle.dy2}px`,
                "--dx3": `${particle.dx3}px`,
                "--dy3": `${particle.dy3}px`,
                "--rot1": `${particle.rot1}deg`,
                "--rot2": `${particle.rot2}deg`,
                "--rot3": `${particle.rot3}deg`,
                "--float-duration": `${particle.duration}ms`,
              } as CSSProperties;

              return (
                <div
                  key={particle.id}
                  style={style}
                  className={`animate-skill-float fixed flex items-center gap-2 rounded-2xl border px-4 py-2.5 shadow-xl backdrop-blur-md ${visual.accentClass}`}
                >
                  {visual.renderIcon("h-8 w-8")}
                  <span className="whitespace-nowrap text-sm font-bold tracking-wide">
                    {particle.skill}
                  </span>
                </div>
              );
            })}
          </div>,
          document.body
        )}
    </>
  );
}
