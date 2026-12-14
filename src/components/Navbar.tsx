import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { AUTHOR } from "@/data/disciplines";
import { ThemeToggle } from "@/components/ThemeToggle";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-3">
          <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-slate-200 transition group-hover:ring-indigo-500 dark:ring-slate-700 dark:group-hover:ring-indigo-400">
            <Image
              src={AUTHOR.avatarUrl}
              alt={AUTHOR.name}
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
              <GraduationCap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              {AUTHOR.name}
            </span>
            <span className="block font-mono text-xs text-slate-500 dark:text-slate-400">
              @{AUTHOR.username}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          <a
            href="#inicio"
            className="transition hover:text-slate-900 dark:hover:text-white"
          >
            Visão Geral
          </a>
          <a
            href="#disciplinas"
            className="transition hover:text-slate-900 dark:hover:text-white"
          >
            Disciplinas
          </a>
          <a
            href="#estatisticas"
            className="transition hover:text-slate-900 dark:hover:text-white"
          >
            Linguagens & Linha do Tempo
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={AUTHOR.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white sm:text-sm"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
