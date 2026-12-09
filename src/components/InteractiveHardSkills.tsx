"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/context/LanguageContext";
import type { HardSkillGroup } from "@/data/profile";
import { GlassCard } from "@/components/GlassCard";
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
    const rawX = event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
    const originX = Math.min(window.innerWidth - 36, Math.max(36, rawX));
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
      <div className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
          <h2 className="text-sm font-semibold tracking-wide text-zinc-100">
            {t.sections.skillsTitle}
          </h2>
          <span className="font-mono text-xs text-zinc-500">
            {t.sections.hardSkillsTitle}
          </span>
        </div>

        <GlassCard>
          <div className="divide-y divide-white/10">
            {groups.map((group) => (
              <div
                key={group.category}
                className="grid gap-3 px-5 py-4 sm:grid-cols-[190px_1fr] sm:items-center sm:gap-5"
              >
                <p className="text-xs font-medium text-zinc-400">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const visual = getSkillVisual(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={(e) => spawnSkillBurst(skill, e)}
                        className="inline-flex touch-manipulation cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors hover:border-emerald-400/50 hover:bg-white/[0.12] hover:text-white active:scale-95"
                      >
                        {visual.renderIcon("h-3.5 w-3.5 shrink-0")}
                        <span>{skill}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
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
                  className="animate-skill-float fixed"
                >
                  {visual.renderIcon("h-12 w-12")}
                </div>
              );
            })}
          </div>,
          document.body
        )}
    </>
  );
}
