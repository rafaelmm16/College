"use client";

import { useMemo, useState } from "react";
import {
  ExternalLink,
  Eye,
  FileCode2,
  FolderGit2,
  ImageIcon,
  Layers,
  LayoutGrid,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  CATEGORIES,
  CategoryId,
  DISCIPLINES,
  Discipline,
  LANGUAGE_COLORS,
  getCategoryInfo,
  getLanguageStats,
} from "@/data/disciplines";
import type { DisciplinePreviewData } from "@/lib/discipline-previews";
import { DisciplinePreviewModal } from "@/components/DisciplinePreviewModal";

type SortOption = "recent" | "oldest" | "alpha";
type ViewMode = "grid" | "grouped";

interface DisciplineCardProps {
  discipline: Discipline;
  preview?: DisciplinePreviewData;
  onPreview: (discipline: Discipline) => void;
}

function DisciplineCard({
  discipline,
  preview,
  onPreview,
}: DisciplineCardProps) {
  const category = getCategoryInfo(discipline.category);
  const langColor = LANGUAGE_COLORS[discipline.language] ?? "#64748b";

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:shadow-lg hover:shadow-cyan-950/5 dark:border-slate-800/90 dark:bg-[#0b1322] dark:hover:border-cyan-500/50 dark:hover:shadow-cyan-950/40">
      {/* Top category accent strip */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${category.accentClass}`}
      />

      <div className="pt-1">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${category.badgeClass}`}
          >
            {category.shortLabel}
          </span>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            {discipline.stars > 0 && (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/25"
                title="Estrelas no GitHub"
              >
                <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                {discipline.stars}
              </span>
            )}
            <span>{discipline.year}</span>
          </div>
        </div>

        <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
          <button
            type="button"
            onClick={() => onPreview(discipline)}
            className="text-left focus:outline-none focus-visible:underline"
          >
            {discipline.title}
          </button>
        </h3>

        <p
          className="mt-1 truncate font-mono text-[11px] text-slate-400 dark:text-slate-500"
          title={discipline.folderPath}
        >
          {discipline.folderPath}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {discipline.description}
        </p>

        {preview && preview.totalFiles > 0 && (
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onPreview(discipline)}
              className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 font-mono text-[11px] text-slate-500 transition hover:border-cyan-300 hover:bg-cyan-50/60 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400 dark:hover:border-cyan-500/40 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-200"
            >
              <FileCode2 className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" />
              <span className="shrink-0">
                {preview.totalFiles}{" "}
                {preview.totalFiles === 1 ? "arquivo" : "arquivos"}
              </span>
              {preview.codeSnippets[0] && (
                <>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="truncate text-slate-600 dark:text-slate-300">
                    {preview.codeSnippets[0].filePath.split("/").pop()}
                  </span>
                </>
              )}
            </button>

            {preview.images.length > 0 && (
              <button
                type="button"
                onClick={() => onPreview(discipline)}
                title="Contém imagens na pré-visualização"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-2 py-1 font-mono text-[11px] text-emerald-700 transition hover:bg-emerald-100/80 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
              >
                <ImageIcon className="h-3 w-3" />
                {preview.images.length}
              </button>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {discipline.topics.map((topic) => (
            <span
              key={topic}
              className="rounded-md bg-slate-100/90 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
            >
              #{topic}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
          <span
            className="h-2.5 w-2.5 rounded-full ring-2 ring-slate-100 dark:ring-slate-800"
            style={{ backgroundColor: langColor }}
          />
          {discipline.language}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onPreview(discipline)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-200/90 bg-cyan-50/70 px-2.5 py-1.5 text-xs font-semibold text-cyan-800 transition hover:border-cyan-300 hover:bg-cyan-100/80 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-500/20"
          >
            <Eye className="h-3.5 w-3.5" />
            Pré-visualizar
          </button>

          <a
            href={discipline.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-cyan-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-cyan-600"
            title="Ver código no GitHub"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Código</span>
            <ExternalLink className="h-3 w-3 opacity-75" />
          </a>
        </div>
      </div>
    </article>
  );
}

interface DisciplineCatalogProps {
  previews: Record<string, DisciplinePreviewData>;
  selectedLanguage: string;
  onSelectLanguage: (language: string) => void;
  previewDisciplineId: string | null;
  onSelectPreview: (id: string | null) => void;
}

export function DisciplineCatalog({
  previews,
  selectedLanguage,
  onSelectLanguage,
  previewDisciplineId,
  onSelectPreview,
}: DisciplineCatalogProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    "all"
  );
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [viewMode, setViewMode] = useState<ViewMode>("grouped");

  const languages = useMemo(() => getLanguageStats(), []);

  const filteredDisciplines = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = DISCIPLINES.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedLanguage !== "all" && item.language !== selectedLanguage) {
        return false;
      }
      if (!query) return true;

      return (
        item.title.toLowerCase().includes(query) ||
        item.repoName.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.language.toLowerCase().includes(query) ||
        item.topics.some((topic) => topic.toLowerCase().includes(query))
      );
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "recent") {
        return b.year - a.year || a.title.localeCompare(b.title, "pt-BR");
      }
      if (sortBy === "oldest") {
        return a.year - b.year || a.title.localeCompare(b.title, "pt-BR");
      }
      return a.title.localeCompare(b.title, "pt-BR");
    });
  }, [search, selectedCategory, selectedLanguage, sortBy]);

  const orderedForNavigation = useMemo(() => {
    if (viewMode === "grid") return filteredDisciplines;
    return CATEGORIES.flatMap((category) =>
      filteredDisciplines.filter((d) => d.category === category.id)
    );
  }, [filteredDisciplines, viewMode]);

  const activePreviewIndex = useMemo(() => {
    if (!previewDisciplineId) return -1;
    return orderedForNavigation.findIndex((d) => d.id === previewDisciplineId);
  }, [orderedForNavigation, previewDisciplineId]);

  const activePreviewDiscipline =
    activePreviewIndex >= 0
      ? orderedForNavigation[activePreviewIndex]
      : DISCIPLINES.find((d) => d.id === previewDisciplineId) ?? null;

  const handleOpenPreview = (discipline: Discipline) => {
    onSelectPreview(discipline.id);
  };

  const handleClosePreview = () => {
    onSelectPreview(null);
  };

  const handlePreviousPreview = () => {
    if (orderedForNavigation.length <= 1 || activePreviewIndex < 0) return;
    const prevIdx =
      (activePreviewIndex - 1 + orderedForNavigation.length) %
      orderedForNavigation.length;
    onSelectPreview(orderedForNavigation[prevIdx].id);
  };

  const handleNextPreview = () => {
    if (orderedForNavigation.length <= 1 || activePreviewIndex < 0) return;
    const nextIdx = (activePreviewIndex + 1) % orderedForNavigation.length;
    onSelectPreview(orderedForNavigation[nextIdx].id);
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedLanguage !== "all";

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("all");
    onSelectLanguage("all");
  };

  return (
    <section
      id="disciplinas"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
            Catálogo Completo
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            Disciplinas Cursadas
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Filtre por área, linguagem ou abra a pré-visualização para explorar
            o README, arquivos e trechos de código.
          </p>
        </div>

        <div className="inline-flex self-start items-center rounded-xl border border-slate-200/90 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#0b1322] sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("grouped")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === "grouped"
                ? "bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Por Área
          </button>
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === "grid"
                ? "bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Grade Única
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xs backdrop-blur-sm dark:border-slate-800 dark:bg-[#0b1322]/90 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar disciplina, repositório, linguagem ou tema..."
              aria-label="Buscar disciplinas"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/90 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-800 dark:bg-[#060b14] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:bg-[#060b14]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedLanguage}
              onChange={(e) => onSelectLanguage(e.target.value)}
              aria-label="Filtrar por linguagem"
              className="rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-[#060b14] dark:text-slate-200 dark:focus:border-cyan-400"
            >
              <option value="all">Todas as linguagens</option>
              {languages.map((lang) => (
                <option key={lang.language} value={lang.language}>
                  {lang.language} ({lang.count})
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Ordenar disciplinas"
              className="rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition focus:border-cyan-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-[#060b14] dark:text-slate-200 dark:focus:border-cyan-400"
            >
              <option value="recent">Mais recentes</option>
              <option value="oldest">Mais antigas</option>
              <option value="alpha">Ordem alfabética (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategory === "all"
                ? "bg-slate-900 text-white shadow-xs dark:bg-cyan-400 dark:text-slate-950"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            }`}
          >
            Todas ({DISCIPLINES.length})
          </button>

          {CATEGORIES.map((category) => {
            const count = DISCIPLINES.filter(
              (d) => d.category === category.id
            ).length;
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                {category.label} ({count})
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-300"
            >
              <X className="h-3.5 w-3.5" />
              Limpar filtros
            </button>
          )}
        </div>
      </div>

      {/* Results Info */}
      <div className="mt-6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          Exibindo{" "}
          <strong className="font-semibold text-slate-900 dark:text-white">
            {filteredDisciplines.length}
          </strong>{" "}
          de {DISCIPLINES.length} repositórios
        </span>
      </div>

      {/* Results */}
      {filteredDisciplines.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-[#0b1322]/60">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            Nenhuma disciplina encontrada
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Tente ajustar os termos de busca ou limpar os filtros aplicados.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:from-cyan-500 hover:to-teal-500"
          >
            Mostrar todas as disciplinas
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDisciplines.map((discipline) => (
            <DisciplineCard
              key={discipline.id}
              discipline={discipline}
              preview={previews[discipline.id]}
              onPreview={handleOpenPreview}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {CATEGORIES.map((category) => {
            const items = filteredDisciplines.filter(
              (d) => d.category === category.id
            );
            if (items.length === 0) return null;

            return (
              <div key={category.id}>
                <div className="mb-5 flex flex-col gap-1 border-b border-slate-200/90 pb-3 dark:border-slate-800/90 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-3 w-3 rounded-full bg-gradient-to-r ${category.accentClass}`}
                      />
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {category.label}
                      </h3>
                      <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-800 ring-1 ring-cyan-600/15 dark:bg-cyan-500/15 dark:text-cyan-300 dark:ring-cyan-400/20">
                        {items.length}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((discipline) => (
                    <DisciplineCard
                      key={discipline.id}
                      discipline={discipline}
                      preview={previews[discipline.id]}
                      onPreview={handleOpenPreview}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Preview Modal */}
      <DisciplinePreviewModal
        key={activePreviewDiscipline?.id ?? "closed"}
        discipline={activePreviewDiscipline}
        preview={
          activePreviewDiscipline
            ? previews[activePreviewDiscipline.id] ?? null
            : null
        }
        onClose={handleClosePreview}
        onPrevious={
          orderedForNavigation.length > 1 ? handlePreviousPreview : undefined
        }
        onNext={orderedForNavigation.length > 1 ? handleNextPreview : undefined}
        currentIndex={activePreviewIndex >= 0 ? activePreviewIndex : undefined}
        totalCount={orderedForNavigation.length}
      />
    </section>
  );
}
