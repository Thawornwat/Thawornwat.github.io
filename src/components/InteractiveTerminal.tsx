"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface TerminalEntry {
  id: number;
  command: string;
  fullText: string;
  shownCount: number;
}

const QUICK_COMMANDS = ["whoami", "skills", "project", "gpa", "contact", "clear"] as const;

export function InteractiveTerminal() {
  const { profile, t } = useLanguage();
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const nextIdRef = useRef(1);
  const logEndRef = useRef<HTMLDivElement>(null);

  const hasActiveTyping = entries.some((entry) => entry.shownCount < entry.fullText.length);

  useEffect(() => {
    if (!hasActiveTyping) return;

    const timer = window.setTimeout(() => {
      setEntries((prev) =>
        prev.map((entry) =>
          entry.shownCount < entry.fullText.length
            ? { ...entry, shownCount: Math.min(entry.fullText.length, entry.shownCount + 4) }
            : entry
        )
      );
    }, 14);

    return () => window.clearTimeout(timer);
  }, [entries, hasActiveTyping]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [entries]);

  function resolveCommand(raw: string): string {
    const cmd = raw.trim().toLowerCase();

    if (cmd === "help") {
      return t.terminal.hint;
    }
    if (cmd === "whoami") {
      return `${profile.name} (${profile.studentId})\n${profile.year} — ${profile.education.major}\n${profile.education.institution}`;
    }
    if (cmd === "skills") {
      return profile.hardSkillGroups
        .map((g) => `• ${g.category}: ${g.items.join(", ")}`)
        .join("\n");
    }
    if (cmd === "project") {
      const p = profile.projects[0];
      return p
        ? `${p.title}\n${t.project.roleLabel} ${p.role}\nStack: ${p.tags.join(" · ")}${p.url ? `\nURL: ${p.url}` : ""}`
        : "-";
    }
    if (cmd === "gpa") {
      return `${t.educationLabels.gpa} ${profile.education.gpa ?? "-"} (${profile.education.faculty})`;
    }
    if (cmd === "contact") {
      return `Email: ${profile.contact.email}\nPhone: ${profile.contact.phone}\nGitHub: ${profile.contact.githubUrl}\nInstagram: ${profile.contact.instagramHandle}`;
    }

    return `${t.terminal.unknownPrefix}: "${raw.trim()}"\n${t.terminal.hint}`;
  }

  function runCommand(rawCmd: string) {
    const cleaned = rawCmd.trim();
    if (!cleaned) return;

    if (cleaned.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    const fullText = resolveCommand(cleaned);
    const id = nextIdRef.current++;

    setEntries((prev) => [
      ...prev.slice(-5).map((item) => ({ ...item, shownCount: item.fullText.length })),
      { id, command: cleaned, fullText, shownCount: 0 },
    ]);
    setInput("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    runCommand(input);
  }

  return (
    <section
      aria-label={t.terminal.title}
      className="overflow-hidden rounded-2xl border border-emerald-500/25 bg-zinc-950/90 shadow-lg shadow-black/50 backdrop-blur-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-300">
            <Terminal className="h-3.5 w-3.5" />
            thawornwat@udru:~
          </span>
        </div>
        <span className="text-xs text-zinc-400">{t.terminal.subtitle}</span>
      </div>

      <div className="p-4 font-mono text-xs sm:p-5 sm:text-sm">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="cursor-pointer rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 hover:text-emerald-200"
            >
              $ {cmd}
            </button>
          ))}
        </div>

        <div className="max-h-56 space-y-3 overflow-y-auto rounded-xl border border-zinc-800/80 bg-black/50 p-3.5 text-zinc-200">
          {entries.length === 0 && (
            <p className="text-emerald-300/80">{t.terminal.welcome}</p>
          )}

          {entries.map((entry) => {
            const isTyping = entry.shownCount < entry.fullText.length;
            return (
              <div key={entry.id} className="space-y-1">
                <p className="text-emerald-400">
                  <span className="text-zinc-500">$ </span>
                  {entry.command}
                </p>
                <pre className="whitespace-pre-wrap font-mono leading-relaxed text-zinc-200">
                  {entry.fullText.slice(0, entry.shownCount)}
                  {isTyping && (
                    <span className="animate-blink-cursor inline-block h-3.5 w-1.5 bg-emerald-400 align-middle" />
                  )}
                </pre>
              </div>
            );
          })}
          <div ref={logEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
          <label htmlFor="terminal-input" className="font-bold text-emerald-400">
            $
          </label>
          <input
            id="terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.terminal.placeholder}
            className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-500 outline-none focus:border-emerald-500/60 sm:text-sm"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            Run
          </button>
        </form>
      </div>
    </section>
  );
}
