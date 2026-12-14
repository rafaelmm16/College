import fs from "node:fs";
import path from "node:path";
import { AUTHOR, DISCIPLINES, Discipline } from "@/data/disciplines";

export interface PreviewFileEntry {
  name: string;
  type: "dir" | "file";
  size?: string;
  githubUrl: string;
}

export interface CodeSnippetPreview {
  filePath: string;
  language: string;
  code: string;
  totalLines: number;
  truncated: boolean;
  githubUrl: string;
}

export interface DisciplinePreviewData {
  readmeMarkdown: string;
  entries: PreviewFileEntry[];
  totalFiles: number;
  totalFolders: number;
  codeSnippet: CodeSnippetPreview | null;
}

const IGNORED_DIRS = new Set([
  ".git",
  ".github",
  ".next",
  ".vscode",
  ".godot",
  "node_modules",
  "dist",
  "build",
  "__pycache__",
  ".expo",
]);

const IGNORED_FILES = new Set([".DS_Store", "Thumbs.db", "package-lock.json"]);

const LANGUAGE_EXTENSIONS: Record<string, string[]> = {
  TypeScript: [".tsx", ".ts"],
  JavaScript: [".jsx", ".js"],
  C: [".c", ".h"],
  "C++": [".cpp", ".ino", ".hpp", ".cc", ".h"],
  Python: [".py"],
  Java: [".java"],
  Assembly: [".asm", ".s"],
  Prolog: [".pl"],
  HTML: [".html", ".css", ".js", ".php"],
  GDScript: [".gd"],
};

const ALL_CODE_EXTENSIONS = new Set([
  ".tsx",
  ".ts",
  ".jsx",
  ".js",
  ".c",
  ".cpp",
  ".ino",
  ".h",
  ".hpp",
  ".py",
  ".java",
  ".asm",
  ".pl",
  ".html",
  ".css",
  ".php",
  ".gd",
]);

const RAW_GITHUB_BASE = `https://raw.githubusercontent.com/${AUTHOR.username}/College/main`;
const BLOB_GITHUB_BASE = `${AUTHOR.repoUrl}/blob/main`;
const TREE_GITHUB_BASE = `${AUTHOR.repoUrl}/tree/main`;

function encodePathSegments(relPath: string): string {
  return relPath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

function cleanReadmeMarkdown(raw: string, folderPath: string): string {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");

  // Strip the top monorepo back-link line if present
  let startIndex = 0;
  while (startIndex < lines.length && lines[startIndex].trim() === "") {
    startIndex++;
  }
  if (
    startIndex < lines.length &&
    lines[startIndex].includes("Voltar ao repositório principal")
  ) {
    startIndex++;
    while (startIndex < lines.length && lines[startIndex].trim() === "") {
      startIndex++;
    }
  }

  const cleaned = lines.slice(startIndex).join("\n").trim();

  // Rewrite relative markdown images ![alt](./file.png) -> GitHub raw URL
  return cleaned.replace(
    /!\[([^\]]*)\]\((?!https?:\/\/|data:)([^)]+)\)/g,
    (_match, alt: string, imgPath: string) => {
      const normalized = imgPath.replace(/^\.\//, "");
      const encoded = encodePathSegments(`${folderPath}/${normalized}`);
      return `![${alt}](${RAW_GITHUB_BASE}/${encoded})`;
    }
  );
}

function countTreeStats(dirPath: string): { files: number; folders: number } {
  let files = 0;
  let folders = 0;

  const walk = (current: string, depth: number) => {
    if (depth > 8) return;
    let items: fs.Dirent[];
    try {
      items = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }

    for (const item of items) {
      if (item.isDirectory()) {
        if (IGNORED_DIRS.has(item.name)) continue;
        folders++;
        walk(path.join(current, item.name), depth + 1);
      } else if (item.isFile()) {
        if (IGNORED_FILES.has(item.name)) continue;
        files++;
      }
    }
  };

  walk(dirPath, 0);
  return { files, folders };
}

function findBestCodeFile(
  rootDir: string,
  preferredLanguage: string
): { fullPath: string; relPath: string } | null {
  const preferredExts = LANGUAGE_EXTENSIONS[preferredLanguage] ?? [];
  const candidates: Array<{
    fullPath: string;
    relPath: string;
    score: number;
  }> = [];

  const walk = (current: string, relBase: string, depth: number) => {
    if (depth > 5 || candidates.length >= 60) return;

    let items: fs.Dirent[];
    try {
      items = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      return;
    }

    for (const item of items) {
      const fullPath = path.join(current, item.name);
      const relPath = relBase ? `${relBase}/${item.name}` : item.name;

      if (item.isDirectory()) {
        if (IGNORED_DIRS.has(item.name)) continue;
        walk(fullPath, relPath, depth + 1);
      } else if (item.isFile()) {
        const ext = path.extname(item.name).toLowerCase();
        if (!ALL_CODE_EXTENSIONS.has(ext)) continue;
        if (
          item.name.endsWith(".min.js") ||
          item.name.endsWith(".d.ts") ||
          item.name.startsWith("vite.config") ||
          item.name.startsWith("eslint.config") ||
          item.name.startsWith("tailwind.config") ||
          item.name.startsWith("postcss.config")
        ) {
          continue;
        }

        let size = 0;
        try {
          size = fs.statSync(fullPath).size;
        } catch {
          continue;
        }
        if (size < 80 || size > 120_000) continue;

        let score = 0;
        const extIdx = preferredExts.indexOf(ext);
        if (extIdx !== -1) {
          score += 50 - extIdx * 5;
        }
        // Prefer shallower files
        score -= depth * 6;
        // Prefer entry-point-like names
        const lower = item.name.toLowerCase();
        if (
          lower.startsWith("main.") ||
          lower.startsWith("app.") ||
          lower.startsWith("index.") ||
          lower.includes("analisador") ||
          lower.includes("rbt")
        ) {
          score += 18;
        }
        // Prefer medium-sized readable files (400B - 12KB)
        if (size >= 400 && size <= 12_000) {
          score += 10;
        }

        candidates.push({ fullPath, relPath, score });
      }
    }
  };

  walk(rootDir, "", 0);
  if (candidates.length === 0) return null;

  candidates.sort((a, b) => b.score - a.score || a.relPath.localeCompare(b.relPath));
  return { fullPath: candidates[0].fullPath, relPath: candidates[0].relPath };
}

function buildCodeSnippet(
  discipline: Discipline,
  rootDir: string
): CodeSnippetPreview | null {
  const best = findBestCodeFile(rootDir, discipline.language);
  if (!best) return null;

  try {
    const raw = fs.readFileSync(best.fullPath, "utf8");
    const allLines = raw.replace(/\r\n/g, "\n").split("\n");
    const maxLines = 45;
    const truncated = allLines.length > maxLines;
    const code = allLines.slice(0, maxLines).join("\n").trimEnd();

    const ext = path.extname(best.relPath).replace(".", "").toLowerCase();
    const encoded = encodePathSegments(`${discipline.folderPath}/${best.relPath}`);

    return {
      filePath: best.relPath,
      language: ext || discipline.language.toLowerCase(),
      code,
      totalLines: allLines.length,
      truncated,
      githubUrl: `${BLOB_GITHUB_BASE}/${encoded}`,
    };
  } catch {
    return null;
  }
}

export function getAllDisciplinePreviews(): Record<string, DisciplinePreviewData> {
  const result: Record<string, DisciplinePreviewData> = {};
  const cwd = process.cwd();

  for (const discipline of DISCIPLINES) {
    const dirPath = path.join(cwd, discipline.folderPath);

    if (!fs.existsSync(dirPath)) {
      result[discipline.id] = {
        readmeMarkdown: `# ${discipline.title}\n\n${discipline.description}`,
        entries: [],
        totalFiles: 0,
        totalFolders: 0,
        codeSnippet: null,
      };
      continue;
    }

    // Read README.md
    let readmeMarkdown = `# ${discipline.title}\n\n${discipline.description}`;
    const readmePath = path.join(dirPath, "README.md");
    if (fs.existsSync(readmePath)) {
      try {
        const rawReadme = fs.readFileSync(readmePath, "utf8");
        readmeMarkdown = cleanReadmeMarkdown(rawReadme, discipline.folderPath);
      } catch {
        // fallback already set
      }
    }

    // Read top-level entries
    let entries: PreviewFileEntry[] = [];
    try {
      const dirents = fs.readdirSync(dirPath, { withFileTypes: true });
      entries = dirents
        .filter((item) => {
          if (item.isDirectory()) return !IGNORED_DIRS.has(item.name);
          if (item.isFile()) return !IGNORED_FILES.has(item.name);
          return false;
        })
        .map((item): PreviewFileEntry => {
          const isDir = item.isDirectory();
          const encoded = encodePathSegments(
            `${discipline.folderPath}/${item.name}`
          );
          let size: string | undefined;
          if (!isDir) {
            try {
              size = formatBytes(fs.statSync(path.join(dirPath, item.name)).size);
            } catch {
              size = undefined;
            }
          }
          return {
            name: item.name,
            type: isDir ? "dir" : "file",
            size,
            githubUrl: `${isDir ? TREE_GITHUB_BASE : BLOB_GITHUB_BASE}/${encoded}`,
          };
        })
        .sort((a, b) => {
          if (a.type !== b.type) return a.type === "dir" ? -1 : 1;
          return a.name.localeCompare(b.name, "pt-BR");
        });
    } catch {
      entries = [];
    }

    const stats = countTreeStats(dirPath);
    const codeSnippet = buildCodeSnippet(discipline, dirPath);

    result[discipline.id] = {
      readmeMarkdown,
      entries,
      totalFiles: stats.files,
      totalFolders: stats.folders,
      codeSnippet,
    };
  }

  return result;
}
