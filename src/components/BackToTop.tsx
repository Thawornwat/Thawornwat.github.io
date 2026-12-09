"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 360);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t.backToTop}
      title={t.backToTop}
      className="fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/[0.07] text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-2xl transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
