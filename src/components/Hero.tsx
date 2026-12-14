"use client";

import {
  ArrowDown,
  BookOpen,
  CalendarRange,
  Code2,
  FolderGit2,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  AUTHOR,
  CATEGORIES,
  DISCIPLINES,
  getLanguageStats,
} from "@/data/disciplines";

interface HeroProps {
  onSelectLanguage?: (language: string) => void;
}

export function Hero({ onSelectLanguage }: HeroProps) {
  const languageStats = getLanguageStats();
  const topLanguages = languageStats.slice(0, 5);
  const years = DISCIPLINES.map((d) => d.year);
  const yearRange = `${Math.min(...years)} – ${Math.max(...years)}`;

  return (
    <section
      id="inicio"
      className="bg-tech-glow relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#060b14]"
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,white,transparent)]" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Intro */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-200/80 bg-cyan-50/80 px-3.5 py-1.5 text-xs font-medium text-cyan-900 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{AUTHOR.role}</span>
              <span className="text-cyan-300 dark:text-cyan-700">•</span>
              <span className="font-mono">{yearRange}</span>
              <span className="text-cyan-300 dark:text-cyan-700">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                {AUTHOR.location}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl sm:leading-[1.1]">
              Disciplinas e Projetos da{" "}
              <span className="bg-gradient-to-r from-cyan-600 via-teal-500 to-emerald-500 bg-clip-text text-transparent dark:from-cyan-300 dark:via-teal-300 dark:to-emerald-300">
                Graduação
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Um acervo técnico reunindo os repositórios desenvolvidos ao longo
              da faculdade — de fundamentos de programação, estruturas de dados
              e teoria da computação até interfaces, web/mobile e projetos
              integradores.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#disciplinas"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-cyan-600/20 transition hover:from-cyan-500 hover:to-teal-500 dark:shadow-cyan-500/15"
              >
                Explorar disciplinas
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#estatisticas"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-cyan-300 hover:bg-cyan-50/50 hover:text-cyan-900 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-500/40 dark:hover:bg-slate-800"
              >
                Linguagens e linha do tempo
              </a>
            </div>
          </div>

          {/* Right Column: Bento Metrics Grid */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            {/* Highlight Tile */}
            <div className="col-span-2 rounded-2xl border border-cyan-200/70 bg-gradient-to-br from-cyan-50/90 via-white to-emerald-50/60 p-5 shadow-xs dark:border-cyan-500/20 dark:from-cyan-950/40 dark:via-[#0b1322] dark:to-emerald-950/30">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Acervo Unificado
                </span>
                <FolderGit2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-mono text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {DISCIPLINES.length}
                </span>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  repositórios com pré-visualização interativa
                </span>
              </div>
            </div>

            {/* Areas Tile */}
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xs backdrop-blur-xs dark:border-slate-800 dark:bg-[#0b1322]/90">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Áreas
                </span>
                <BookOpen className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
              <p className="mt-2.5 font-mono text-2xl font-bold text-slate-950 dark:text-white">
                {CATEGORIES.length}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Eixos temáticos
              </p>
            </div>

            {/* Period Tile */}
            <div className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xs backdrop-blur-xs dark:border-slate-800 dark:bg-[#0b1322]/90">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Período
                </span>
                <CalendarRange className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="mt-2.5 font-mono text-2xl font-bold text-slate-950 dark:text-white">
                {yearRange}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Jornada acadêmica
              </p>
            </div>

            {/* Stack Pill Tile */}
            <div className="col-span-2 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xs backdrop-blur-xs dark:border-slate-800 dark:bg-[#0b1322]/90">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Principais Linguagens ({languageStats.length})
                </span>
                <Code2 className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {topLanguages.map((lang) => (
                  <button
                    key={lang.language}
                    type="button"
                    onClick={() => onSelectLanguage?.(lang.language)}
                    title={`Filtrar disciplinas em ${lang.language}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-cyan-400 hover:bg-cyan-50/70 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/60 dark:hover:bg-cyan-950/50 dark:hover:text-cyan-200"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    {lang.language}
                    <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                      {lang.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
