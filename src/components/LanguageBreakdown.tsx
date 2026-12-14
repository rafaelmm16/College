"use client";

import { Calendar, Code2, Eye } from "lucide-react";
import { DISCIPLINES, getLanguageStats } from "@/data/disciplines";

interface LanguageBreakdownProps {
  selectedLanguage?: string;
  onSelectLanguage?: (language: string) => void;
  onOpenPreview?: (disciplineId: string) => void;
}

export function LanguageBreakdown({
  selectedLanguage = "all",
  onSelectLanguage,
  onOpenPreview,
}: LanguageBreakdownProps) {
  const languageStats = getLanguageStats();

  const timelineMap = new Map<number, typeof DISCIPLINES>();
  for (const discipline of DISCIPLINES) {
    const list = timelineMap.get(discipline.year) ?? [];
    list.push(discipline);
    timelineMap.set(discipline.year, list);
  }

  const timeline = Array.from(timelineMap.entries()).sort(
    ([yearA], [yearB]) => yearA - yearB
  );

  return (
    <section
      id="estatisticas"
      className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-[#060b14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
            Métricas & Evolução
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            Linguagens & Linha do Tempo
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Languages Distribution Bento Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0b1322] lg:col-span-5">
            <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
              <Code2 className="h-5 w-5" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Stack Acadêmica
              </span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
              Linguagens Utilizadas
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Clique em qualquer linguagem para filtrar o catálogo acima.
            </p>

            {/* Stacked progress bar */}
            <div className="mt-6 flex h-3.5 w-full overflow-hidden rounded-full bg-slate-200/90 p-0.5 dark:bg-slate-800">
              {languageStats.map((stat) => (
                <button
                  key={stat.language}
                  type="button"
                  onClick={() => onSelectLanguage?.(stat.language)}
                  className="h-full transition-opacity first:rounded-l-full last:rounded-r-full hover:opacity-80"
                  style={{
                    width: `${(stat.count / DISCIPLINES.length) * 100}%`,
                    backgroundColor: stat.color,
                  }}
                  title={`Filtrar por ${stat.language} (${stat.count} repositório(s))`}
                  aria-label={`Filtrar por ${stat.language}`}
                />
              ))}
            </div>

            <ul className="mt-5 space-y-1.5">
              {languageStats.map((stat) => {
                const isSelected = selectedLanguage === stat.language;
                return (
                  <li key={stat.language}>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectLanguage?.(isSelected ? "all" : stat.language)
                      }
                      className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-sm transition ${
                        isSelected
                          ? "bg-cyan-50 ring-1 ring-cyan-400/50 dark:bg-cyan-500/15 dark:ring-cyan-400/40"
                          : "hover:bg-white dark:hover:bg-slate-800/60"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 rounded-full ring-2 ring-white dark:ring-[#0b1322]"
                          style={{ backgroundColor: stat.color }}
                        />
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {stat.language}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {stat.count}{" "}
                          {stat.count === 1 ? "repositório" : "repositórios"}
                        </span>
                        <span className="w-10 text-right font-semibold text-slate-800 dark:text-cyan-300">
                          {stat.percentage}%
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Academic Timeline Bento Card */}
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 shadow-xs dark:border-slate-800/90 dark:bg-[#0b1322] lg:col-span-7">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <Calendar className="h-5 w-5" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Evolução
              </span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-slate-950 dark:text-white">
              Linha do Tempo dos Repositórios
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Clique em uma disciplina para abrir sua pré-visualização completa.
            </p>

            <div className="mt-6 space-y-4">
              {timeline.map(([year, items]) => (
                <div
                  key={year}
                  className="relative flex gap-4 border-l-2 border-cyan-200/90 pl-5 dark:border-cyan-500/30"
                >
                  <span className="absolute top-1.5 -left-[5px] h-2 w-2 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 ring-4 ring-slate-50 dark:ring-[#0b1322]" />
                  <span className="w-11 shrink-0 font-mono text-sm font-bold text-cyan-700 dark:text-cyan-300">
                    {year}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenPreview?.(item.id)}
                        className="group inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-cyan-400 hover:bg-cyan-50/60 hover:text-cyan-800 dark:border-slate-800 dark:bg-[#060b14] dark:text-slate-300 dark:hover:border-cyan-500/60 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-200"
                      >
                        <Eye className="h-3 w-3 text-slate-400 transition group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
                        {item.title}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
