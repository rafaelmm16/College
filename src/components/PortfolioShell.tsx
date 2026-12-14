"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { DISCIPLINES } from "@/data/disciplines";
import type { DisciplinePreviewData } from "@/lib/discipline-previews";
import { Hero } from "@/components/Hero";
import { DisciplineCatalog } from "@/components/DisciplineCatalog";
import { LanguageBreakdown } from "@/components/LanguageBreakdown";

const PREVIEW_HASH_EVENT = "college-preview-hash-change";
const VALID_IDS = new Set(DISCIPLINES.map((d) => d.id));

function readPreviewIdFromHash(): string | null {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash;
  if (!hash.startsWith("#preview=")) return null;
  const id = decodeURIComponent(hash.slice("#preview=".length));
  return VALID_IDS.has(id) ? id : null;
}

function subscribePreviewHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener(PREVIEW_HASH_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(PREVIEW_HASH_EVENT, callback);
  };
}

function writePreviewHash(id: string | null) {
  if (typeof window === "undefined") return;
  const nextUrl = id
    ? `${window.location.pathname}${window.location.search}#preview=${encodeURIComponent(id)}`
    : `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(null, "", nextUrl);
  window.dispatchEvent(new Event(PREVIEW_HASH_EVENT));
}

interface PortfolioShellProps {
  previews: Record<string, DisciplinePreviewData>;
}

export function PortfolioShell({ previews }: PortfolioShellProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("all");

  const previewDisciplineId = useSyncExternalStore<string | null>(
    subscribePreviewHash,
    readPreviewIdFromHash,
    () => null
  );

  const handleSelectPreview = useCallback((id: string | null) => {
    writePreviewHash(id);
  }, []);

  const handleFilterByLanguage = useCallback((language: string) => {
    setSelectedLanguage(language);
    const catalog = document.getElementById("disciplinas");
    if (catalog) {
      catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <>
      <Hero onSelectLanguage={handleFilterByLanguage} />
      <DisciplineCatalog
        previews={previews}
        selectedLanguage={selectedLanguage}
        onSelectLanguage={setSelectedLanguage}
        previewDisciplineId={previewDisciplineId}
        onSelectPreview={handleSelectPreview}
      />
      <LanguageBreakdown
        selectedLanguage={selectedLanguage}
        onSelectLanguage={handleFilterByLanguage}
        onOpenPreview={handleSelectPreview}
      />
    </>
  );
}
