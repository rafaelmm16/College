"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
      className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-200/90 bg-white/90 text-cyan-700 shadow-lg shadow-cyan-950/10 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-cyan-50 dark:border-cyan-500/30 dark:bg-[#0b1322]/90 dark:text-cyan-300 dark:shadow-black/40 dark:hover:border-cyan-400/60 dark:hover:bg-cyan-950/60"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
