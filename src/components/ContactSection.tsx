"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SectionCard } from "@/components/SectionCard";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.01-.02-1.98-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46H16.7V5a22.5 22.5 0 0 0-2.46-.13c-2.44 0-4.11 1.49-4.11 4.22V11H7.4v3h2.73v8h3.37Z" />
    </svg>
  );
}

interface ContactCardItem {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  copyable?: boolean;
  icon: ReactNode;
}

export function ContactSection() {
  const { profile, t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      setToastMessage(`${t.contactLabels.toastPrefix} ${value}`);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopiedKey(null);
        setToastMessage(null);
      }, 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  const contactItems: ContactCardItem[] = [
    {
      label: t.contactLabels.email,
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      copyable: true,
      icon: <Mail className="h-5 w-5" />,
    },
    {
      label: t.contactLabels.phone,
      value: profile.contact.phone,
      href: `tel:${profile.contact.phone}`,
      copyable: true,
      icon: <Phone className="h-5 w-5" />,
    },
    {
      label: "GitHub",
      value: profile.contact.githubLabel,
      href: profile.contact.githubUrl,
      external: true,
      icon: <GitHubIcon />,
    },
    {
      label: "Instagram",
      value: profile.contact.instagramHandle,
      href: profile.contact.instagramUrl,
      external: true,
      icon: <InstagramIcon />,
    },
    {
      label: "Facebook",
      value: profile.contact.facebookLabel,
      href: profile.contact.facebookUrl,
      external: true,
      icon: <FacebookIcon />,
    },
  ];

  return (
    <>
      <SectionCard
        id="contact"
        title={t.sections.contactTitle}
        subtitle="Contact"
        icon={<Mail className="h-5 w-5" />}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {contactItems.map((item) => {
            const isCopied = copiedKey === item.label;
            return (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-zinc-950/75 p-4 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/10"
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-400">{item.label}</p>
                    <p className="break-words text-sm font-semibold text-zinc-100">
                      {item.value}
                    </p>
                  </div>
                </a>

                {item.copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.label, item.value)}
                    aria-label={`${t.contactLabels.copy} ${item.label}`}
                    title={isCopied ? t.contactLabels.copied : t.contactLabels.copy}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/30 bg-zinc-900 px-2 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </SectionCard>

      {toastMessage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-zinc-900/95 px-4 py-2.5 text-xs font-semibold text-emerald-300 shadow-xl shadow-black/60 backdrop-blur-md sm:text-sm"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>,
          document.body
        )}
    </>
  );
}
