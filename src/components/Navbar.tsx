"use client";

import { useState } from "react";
import Image from "next/image";
import { GraduationCap, Menu, X } from "lucide-react";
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

const NAV_LINKS = [
  { href: "#inicio", label: "Visão Geral" },
  { href: "#disciplinas", label: "Disciplinas" },
  { href: "#estatisticas", label: "Linguagens & Linha do Tempo" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#060b14]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-cyan-500/30 transition group-hover:ring-cyan-500 dark:ring-cyan-400/30 dark:group-hover:ring-cyan-400">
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
              <GraduationCap className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              {AUTHOR.name}
            </span>
            <span className="block font-mono text-xs text-slate-500 dark:text-slate-400">
              @{AUTHOR.username}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/80 p-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 transition hover:bg-white hover:text-cyan-700 hover:shadow-2xs dark:hover:bg-slate-800 dark:hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={AUTHOR.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-8.5 items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-cyan-300 hover:bg-cyan-50/50 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-200 sm:inline-flex sm:px-3.5"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-[#060b14]/95 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-cyan-50 hover:text-cyan-800 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href={AUTHOR.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-cyan-300 hover:text-cyan-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:hidden"
            >
              <GitHubIcon className="h-4 w-4" />
              Perfil no GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
