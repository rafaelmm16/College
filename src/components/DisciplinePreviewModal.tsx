"use client";

import { Fragment, ReactNode, useEffect, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  FileCode2,
  FileText,
  Folder,
  FolderGit2,
  FolderTree,
  Star,
  X,
} from "lucide-react";
import {
  Discipline,
  LANGUAGE_COLORS,
  getCategoryInfo,
} from "@/data/disciplines";
import type { DisciplinePreviewData } from "@/lib/discipline-previews";

type PreviewTab = "readme" | "files" | "code";

interface DisciplinePreviewModalProps {
  discipline: Discipline | null;
  preview: DisciplinePreviewData | null;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  currentIndex?: number;
  totalCount?: number;
}

function renderInlineMarkdown(text: string): ReactNode[] {
  // Tokenize inline code, images, links, bold, and italic
  const pattern =
    /(`[^`]+`)|(!\[[^\]]*\]\([^)]+\))|(\[[^\]]+\]\([^)]+\))|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("`")) {
      parts.push(
        <code
          key={key++}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[12px] text-indigo-700 dark:bg-slate-800 dark:text-indigo-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("![")) {
      const m = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(token);
      if (m) {
        parts.push(
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={key++}
            src={m[2]}
            alt={m[1]}
            loading="lazy"
            className="my-3 max-h-72 rounded-xl border border-slate-200 object-contain shadow-xs dark:border-slate-700"
          />
        );
      }
    } else if (token.startsWith("[")) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (m) {
        parts.push(
          <a
            key={key++}
            href={m[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-indigo-600 underline decoration-indigo-300 underline-offset-2 transition hover:text-indigo-800 dark:text-indigo-400 dark:decoration-indigo-500/50 dark:hover:text-indigo-300"
          >
            {m[1]}
          </a>
        );
      }
    } else if (token.startsWith("**")) {
      parts.push(
        <strong
          key={key++}
          className="font-semibold text-slate-900 dark:text-slate-100"
        >
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("*")) {
      parts.push(
        <em key={key++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function MarkdownPreview({ markdown }: { markdown: string }) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push(
        <div
          key={blockKey++}
          className="my-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-700/80 dark:bg-slate-950"
        >
          {lang && (
            <div className="border-b border-slate-800 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              {lang}
            </div>
          )}
          <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-slate-100">
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h4
          key={blockKey++}
          className="mt-5 mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100"
        >
          {renderInlineMarkdown(trimmed.slice(4))}
        </h4>
      );
      i++;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h3
          key={blockKey++}
          className="mt-6 mb-2.5 border-b border-slate-200/80 pb-1.5 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white"
        >
          {renderInlineMarkdown(trimmed.slice(3))}
        </h3>
      );
      i++;
      continue;
    }
    if (trimmed.startsWith("# ")) {
      // Skip duplicate top-level H1 since the modal header already shows the title
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={blockKey++}
          className="my-3 rounded-r-xl border-l-3 border-indigo-500 bg-indigo-50/70 px-4 py-2.5 text-xs text-slate-700 dark:bg-indigo-950/40 dark:text-slate-300"
        >
          {quoteLines.map((qLine, idx) => (
            <Fragment key={idx}>
              {idx > 0 && <br />}
              {renderInlineMarkdown(qLine)}
            </Fragment>
          ))}
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={blockKey++}
          className="my-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={blockKey++}
          className="my-2.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Standalone image line
    if (/^!\[[^\]]*\]\([^)]+\)$/.test(trimmed)) {
      blocks.push(
        <div key={blockKey++} className="my-3 flex justify-center">
          {renderInlineMarkdown(trimmed)}
        </div>
      );
      i++;
      continue;
    }

    // Paragraph
    const paragraphLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("```") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paragraphLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p
        key={blockKey++}
        className="my-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
      >
        {renderInlineMarkdown(paragraphLines.join(" "))}
      </p>
    );
  }

  return <div>{blocks}</div>;
}

export function DisciplinePreviewModal({
  discipline,
  preview,
  onClose,
  onPrevious,
  onNext,
  currentIndex,
  totalCount,
}: DisciplinePreviewModalProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("readme");
  const [copied, setCopied] = useState(false);

  // Keyboard shortcuts + body scroll lock
  useEffect(() => {
    if (!discipline) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && onPrevious) {
        onPrevious();
      } else if (event.key === "ArrowRight" && onNext) {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [discipline, onClose, onPrevious, onNext]);

  if (!discipline || !preview) return null;

  const category = getCategoryInfo(discipline.category);
  const langColor = LANGUAGE_COLORS[discipline.language] ?? "#64748b";
  const codeLines = preview.codeSnippet
    ? preview.codeSnippet.code.split("\n")
    : [];

  const handleCopyCode = async () => {
    if (!preview.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(preview.codeSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-slate-200 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${category.badgeClass}`}
                >
                  {category.shortLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: langColor }}
                  />
                  {discipline.language}
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {discipline.year}
                </span>
                {discipline.stars > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-mono text-xs text-amber-700 ring-1 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/20">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                    {discipline.stars}
                  </span>
                )}
              </div>

              <h2
                id="preview-modal-title"
                className="mt-2.5 text-xl font-bold text-slate-950 dark:text-white sm:text-2xl"
              >
                {discipline.title}
              </h2>
              <p className="mt-0.5 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                {discipline.folderPath}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar pré-visualização"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => setActiveTab("readme")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "readme"
                    ? "bg-slate-900 text-white dark:bg-indigo-600"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Visão Geral
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("files")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  activeTab === "files"
                    ? "bg-slate-900 text-white dark:bg-indigo-600"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <FolderTree className="h-3.5 w-3.5" />
                Arquivos
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                    activeTab === "files"
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {preview.entries.length}
                </span>
              </button>

              {preview.codeSnippet && (
                <button
                  type="button"
                  onClick={() => setActiveTab("code")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeTab === "code"
                      ? "bg-slate-900 text-white dark:bg-indigo-600"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Código
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span>
                {preview.totalFiles}{" "}
                {preview.totalFiles === 1 ? "arquivo" : "arquivos"}
              </span>
              {preview.totalFolders > 0 && (
                <>
                  <span>•</span>
                  <span>
                    {preview.totalFolders}{" "}
                    {preview.totalFolders === 1 ? "pasta" : "pastas"}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {activeTab === "readme" && (
            <div>
              <MarkdownPreview markdown={preview.readmeMarkdown} />

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                {discipline.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === "files" && (
            <div>
              <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
                Estrutura principal da pasta{" "}
                <code className="font-mono text-slate-700 dark:text-slate-300">
                  {discipline.repoName}/
                </code>
                . Clique em qualquer item para abrir diretamente no GitHub.
              </p>

              {preview.entries.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  Nenhum arquivo listado nesta pasta.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                  {preview.entries.map((entry) => (
                    <li key={entry.name}>
                      <a
                        href={entry.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 bg-white px-4 py-2.5 text-sm transition hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/70"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          {entry.type === "dir" ? (
                            <Folder className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                          ) : entry.name.endsWith(".md") ? (
                            <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                          ) : (
                            <FileCode2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                          <span className="truncate font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
                            {entry.name}
                            {entry.type === "dir" ? "/" : ""}
                          </span>
                        </span>

                        <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-slate-400">
                          {entry.size && <span>{entry.size}</span>}
                          <ExternalLink className="h-3 w-3 opacity-60" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === "code" && preview.codeSnippet && (
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <FileCode2 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                  <span className="truncate font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {preview.codeSnippet.filePath}
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {preview.codeSnippet.totalLines} linhas
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar trecho
                      </>
                    )}
                  </button>

                  <a
                    href={preview.codeSnippet.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-indigo-600 transition hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-400 dark:hover:bg-slate-700"
                  >
                    Arquivo completo
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-800">
                <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
                  <table className="w-full border-collapse">
                    <tbody>
                      {codeLines.map((line, idx) => (
                        <tr key={idx}>
                          <td className="w-10 select-none pr-4 text-right align-top text-slate-500">
                            {idx + 1}
                          </td>
                          <td className="whitespace-pre text-slate-100">
                            {line || " "}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {preview.codeSnippet.truncated && (
                  <div className="border-t border-slate-800 bg-slate-900/90 px-4 py-2 text-center text-xs text-slate-400">
                    Exibindo as primeiras {codeLines.length} de{" "}
                    {preview.codeSnippet.totalLines} linhas —{" "}
                    <a
                      href={preview.codeSnippet.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-indigo-400 hover:underline"
                    >
                      ver arquivo completo no GitHub
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div className="flex items-center gap-2">
            {onPrevious && (
              <button
                type="button"
                onClick={onPrevious}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                title="Disciplina anterior (seta esquerda)"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Anterior
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                title="Próxima disciplina (seta direita)"
              >
                Próxima
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            )}
            {typeof currentIndex === "number" &&
              typeof totalCount === "number" &&
              totalCount > 1 && (
                <span className="ml-1 hidden font-mono text-xs text-slate-400 sm:inline">
                  {currentIndex + 1} / {totalCount}
                </span>
              )}
          </div>

          <a
            href={discipline.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            Abrir no GitHub
            <ExternalLink className="h-3 w-3 opacity-80" />
          </a>
        </div>
      </div>
    </div>
  );
}
