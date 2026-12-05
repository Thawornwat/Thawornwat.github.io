import type { ReactNode } from "react";
import { BarChart3, Code2, Database } from "lucide-react";

interface SkillVisual {
  accentClass: string;
  renderIcon: (sizeClass?: string) => ReactNode;
}

const SKILL_VISUALS: Record<string, SkillVisual> = {
  HTML: {
    accentClass: "border-orange-500/60 bg-orange-950/90 text-orange-200 shadow-orange-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
        <path fill="#EF652A" d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" />
        <path
          fill="#FFF"
          d="M12 9.4H8.6l-.2-2.2H12V5H6l.6 6.6H12V9.4zm0 5.8l-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3z"
        />
        <path
          fill="#EBEBEB"
          d="M12 9.4v2.2h2.9l-.3 2.9-2.6.7v2.3l4.7-1.3.6-6.8H12zm0-4.4v2.2h5.7l.2-2.2H12z"
        />
      </svg>
    ),
  },
  CSS: {
    accentClass: "border-sky-500/60 bg-sky-950/90 text-sky-200 shadow-sky-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
        <path fill="#33A9DC" d="M12 3.6v16.7l6-1.6L19.3 3.6H12z" />
        <path
          fill="#FFF"
          d="M12 9.4H6.5l.2 2.2H12V9.4zM6.1 5l.2 2.2H12V5H6.1zm5.9 10.2l-2.6-.7-.2-1.9H7l.3 3.6 4.7 1.3v-2.3z"
        />
        <path
          fill="#EBEBEB"
          d="M15.1 11.6l-.3 2.9-2.8.7v2.3l4.8-1.3.7-7.4H12v2.2h3.1v.6zM12 5v2.2h5.7l.2-2.2H12z"
        />
      </svg>
    ),
  },
  JavaScript: {
    accentClass: "border-yellow-400/60 bg-yellow-950/90 text-yellow-200 shadow-yellow-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
        <text
          x="12"
          y="17"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="800"
          fill="#111827"
          fontFamily="sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  TypeScript: {
    accentClass: "border-blue-500/60 bg-blue-950/90 text-blue-200 shadow-blue-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
        <text
          x="12"
          y="17"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  Python: {
    accentClass: "border-amber-400/60 bg-slate-900/95 text-amber-200 shadow-amber-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C7.6 2 8 3.9 8 3.9v2h4v.7H6.2S3 6.2 3 10.6s2.8 4.2 2.8 4.2h1.7v-2s-.1-2.8 2.7-2.8h4.5s2.5 0 2.5-2.4V4.5S17.6 2 11.9 2zm-2 1.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.3 0 3.9-1.9 3.9-1.9v-2h-4v-.7h5.8s3.2.4 3.2-4-2.8-4.2-2.8-4.2h-1.7v2s.1 2.8-2.7 2.8H9.3s-2.5 0-2.5 2.4v3.1S6.4 22 12.1 22zm2-1.6a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
        />
      </svg>
    ),
  },
  "C++": {
    accentClass: "border-blue-400/60 bg-blue-950/90 text-blue-200 shadow-blue-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          C++
        </text>
      </svg>
    ),
  },
  C: {
    accentClass: "border-slate-400/60 bg-slate-900/95 text-slate-100 shadow-slate-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#3949AB" />
        <text
          x="12"
          y="15.5"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          C
        </text>
      </svg>
    ),
  },
  PHP: {
    accentClass: "border-indigo-400/60 bg-indigo-950/90 text-indigo-200 shadow-indigo-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill="#777BB4" />
        <text
          x="12"
          y="14.5"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="sans-serif"
        >
          PHP
        </text>
      </svg>
    ),
  },
  Angular: {
    accentClass: "border-rose-500/60 bg-rose-950/90 text-rose-200 shadow-rose-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <path fill="#DD0031" d="M12 2L3 5.2l1.4 11.7L12 22l7.6-5.1L21 5.2 12 2z" />
        <path fill="#C3002F" d="M12 2v20l7.6-5.1L21 5.2 12 2z" />
        <path
          fill="#FFFFFF"
          d="M12 5.4L6.8 17h2l1-2.5h4.4l1 2.5h2L12 5.4zm1.4 7.2h-2.8L12 9.1l1.4 3.5z"
        />
      </svg>
    ),
  },
  React: {
    accentClass: "border-cyan-400/60 bg-cyan-950/90 text-cyan-200 shadow-cyan-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    ),
  },
  "Next.js": {
    accentClass: "border-zinc-400/60 bg-zinc-900/95 text-zinc-100 shadow-zinc-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#18181B" stroke="#E4E4E7" strokeWidth="1.4" />
        <path stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" d="M8.5 16V8.5l8 9.5" />
        <path stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" d="M15.5 8.5v4.8" />
      </svg>
    ),
  },
  SQL: {
    accentClass: "border-emerald-400/60 bg-emerald-950/95 text-emerald-200 shadow-emerald-500/25",
    renderIcon: (size = "h-6 w-6") => <Database className={`${size} text-emerald-400`} />,
  },
  "การจัดการ Database": {
    accentClass: "border-emerald-400/60 bg-emerald-950/95 text-emerald-200 shadow-emerald-500/25",
    renderIcon: (size = "h-6 w-6") => <Database className={`${size} text-emerald-400`} />,
  },
  "Database Management": {
    accentClass: "border-emerald-400/60 bg-emerald-950/95 text-emerald-200 shadow-emerald-500/25",
    renderIcon: (size = "h-6 w-6") => <Database className={`${size} text-emerald-400`} />,
  },
  "การจัดการ Dashboard": {
    accentClass: "border-teal-400/60 bg-teal-950/95 text-teal-200 shadow-teal-500/25",
    renderIcon: (size = "h-6 w-6") => <BarChart3 className={`${size} text-teal-400`} />,
  },
  "Dashboard Management": {
    accentClass: "border-teal-400/60 bg-teal-950/95 text-teal-200 shadow-teal-500/25",
    renderIcon: (size = "h-6 w-6") => <BarChart3 className={`${size} text-teal-400`} />,
  },
  "Android Studio": {
    accentClass: "border-lime-400/60 bg-lime-950/90 text-lime-200 shadow-lime-500/25",
    renderIcon: (size = "h-6 w-6") => (
      <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
        <path
          fill="#3DDC84"
          d="M16.5 8.5l1.4-2.4a.4.4 0 1 0-.7-.4l-1.4 2.5a7.2 7.2 0 0 0-7.6 0L6.8 5.7a.4.4 0 1 0-.7.4l1.4 2.4A6.7 6.7 0 0 0 4.5 14h15a6.7 6.7 0 0 0-3-5.5zM9 12a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6zm6 0a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
        />
        <rect x="6" y="15" width="12" height="5" rx="1.5" fill="#3DDC84" />
      </svg>
    ),
  },
};

export function getSkillVisual(skillName: string): SkillVisual {
  return (
    SKILL_VISUALS[skillName] ?? {
      accentClass: "border-emerald-400/60 bg-zinc-900/95 text-emerald-200 shadow-emerald-500/25",
      renderIcon: (size = "h-6 w-6") => <Code2 className={`${size} text-emerald-400`} />,
    }
  );
}
