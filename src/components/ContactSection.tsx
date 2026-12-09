"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { useLanguage } from "@/context/LanguageContext";

interface ContactRowItem {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  copyable?: boolean;
  icon?: ReactNode;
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
      // Clipboard unavailable in restricted contexts
    }
  }

  const contactItems: ContactRowItem[] = [
    {
      label: t.contactLabels.email,
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      copyable: true,
      icon: <Mail className="h-4 w-4" />,
    },
    {
      label: t.contactLabels.phone,
      value: profile.contact.phone,
      href: `tel:${profile.contact.phone}`,
      copyable: true,
      icon: <Phone className="h-4 w-4" />,
    },
    {
      label: "GitHub",
      value: profile.contact.githubLabel,
      href: profile.contact.githubUrl,
      external: true,
    },
    {
      label: "Instagram",
      value: profile.contact.instagramHandle,
      href: profile.contact.instagramUrl,
      external: true,
    },
    {
      label: "Facebook",
      value: profile.contact.facebookLabel,
      href: profile.contact.facebookUrl,
      external: true,
    },
  ];

  return (
    <>
      <section id="contact" className="scroll-mt-20 space-y-5">
        <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
          <h2 className="text-sm font-semibold tracking-wide text-zinc-100">
            {t.sections.contactTitle}
          </h2>
          <span className="font-mono text-xs text-zinc-500">Direct</span>
        </div>

        <GlassCard>
          <div className="divide-y divide-white/10">
          {contactItems.map((item) => {
            const isCopied = copiedKey === item.label;
            return (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-white/[0.02] sm:gap-4 sm:px-5"
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex min-w-0 flex-1 flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  <span className="flex max-w-full items-center gap-1.5 text-[13px] font-medium text-zinc-100 transition-colors group-hover:text-emerald-400 sm:text-sm">
                    <span className="break-all sm:truncate">{item.value}</span>
                    {item.external && (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
                    )}
                  </span>
                </a>

                {item.copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.label, item.value)}
                    aria-label={`${t.contactLabels.copy} ${item.label}`}
                    title={isCopied ? t.contactLabels.copied : t.contactLabels.copy}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.07] px-2.5 py-1.5 text-xs font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">{t.contactLabels.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.contactLabels.copy}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
          </div>
        </GlassCard>
      </section>

      {toastMessage &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="fixed top-16 right-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-[#0F1512]/90 px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:top-5 sm:right-5 sm:left-auto sm:text-sm"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>,
          document.body
        )}
    </>
  );
}
