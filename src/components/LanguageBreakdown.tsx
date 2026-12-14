import { Calendar, Code2 } from "lucide-react";
import { DISCIPLINES, getLanguageStats } from "@/data/disciplines";

export function LanguageBreakdown() {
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
              Distribuição das linguagens principais presentes nos{" "}
              {DISCIPLINES.length} repositórios da graduação.
            </p>

            {/* Stacked progress bar */}
            <div className="mt-6 flex h-3.5 w-full overflow-hidden rounded-full bg-slate-200/90 p-0.5 dark:bg-slate-800">
              {languageStats.map((stat) => (
                <div
                  key={stat.language}
                  className="first:rounded-l-full last:rounded-r-full"
                  style={{
                    width: `${(stat.count / DISCIPLINES.length) * 100}%`,
                    backgroundColor: stat.color,
                  }}
                  title={`${stat.language}: ${stat.count} repositório(s)`}
                />
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {languageStats.map((stat) => (
                <li
                  key={stat.language}
                  className="flex items-center justify-between text-sm"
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
                </li>
              ))}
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
              Ano de criação dos repositórios ao longo da jornada universitária.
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
                      <a
                        key={item.id}
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-cyan-400 hover:bg-cyan-50/60 hover:text-cyan-800 dark:border-slate-800 dark:bg-[#060b14] dark:text-slate-300 dark:hover:border-cyan-500/60 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-200"
                      >
                        {item.title}
                      </a>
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
