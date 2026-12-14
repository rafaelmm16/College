export interface HighlightToken {
  text: string;
  className?: string;
}

const KEYWORDS = new Set([
  // C / C++ / Java / JS / TS / PHP
  "if",
  "else",
  "for",
  "while",
  "do",
  "switch",
  "case",
  "default",
  "break",
  "continue",
  "return",
  "void",
  "int",
  "float",
  "double",
  "char",
  "bool",
  "boolean",
  "long",
  "short",
  "unsigned",
  "signed",
  "const",
  "let",
  "var",
  "static",
  "struct",
  "enum",
  "typedef",
  "sizeof",
  "class",
  "interface",
  "type",
  "extends",
  "implements",
  "public",
  "private",
  "protected",
  "new",
  "this",
  "super",
  "null",
  "nullptr",
  "true",
  "false",
  "import",
  "export",
  "from",
  "function",
  "async",
  "await",
  "try",
  "catch",
  "finally",
  "throw",
  "namespace",
  "using",
  "auto",
  "template",
  "typename",
  // Python / GDScript
  "def",
  "func",
  "elif",
  "pass",
  "lambda",
  "with",
  "as",
  "in",
  "is",
  "not",
  "and",
  "or",
  "None",
  "True",
  "False",
  "self",
  "yield",
  "global",
  "nonlocal",
  "print",
  "onready",
  "signal",
  // Assembly
  "mov",
  "add",
  "sub",
  "mul",
  "div",
  "lw",
  "sw",
  "li",
  "la",
  "beq",
  "bne",
  "j",
  "jal",
  "jr",
  "syscall",
  // Prolog
  "is",
  "not",
  "fail",
  "write",
  "nl",
]);

const TYPES = new Set([
  "string",
  "number",
  "String",
  "Integer",
  "Boolean",
  "Array",
  "Record",
  "Promise",
  "React",
  "size_t",
  "FILE",
  "Node",
  "Vector2",
  "Vector3",
  "Node2D",
  "KinematicBody2D",
  "CharacterBody2D",
]);

function isHashCommentLanguage(lang: string): boolean {
  const l = lang.toLowerCase();
  return l === "py" || l === "python" || l === "gd" || l === "gdscript" || l === "asm" || l === "s";
}

function isPercentCommentLanguage(lang: string): boolean {
  const l = lang.toLowerCase();
  return l === "pl" || l === "prolog";
}

export function tokenizeCodeLine(line: string, language: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  const trimmed = line.trimStart();

  // Preprocessor directives in C/C++/Arduino
  if (
    !isHashCommentLanguage(language) &&
    (trimmed.startsWith("#include") ||
      trimmed.startsWith("#define") ||
      trimmed.startsWith("#ifndef") ||
      trimmed.startsWith("#ifdef") ||
      trimmed.startsWith("#endif") ||
      trimmed.startsWith("#pragma"))
  ) {
    return [{ text: line, className: "text-emerald-400" }];
  }

  // Assembly labels or directives (.data, .text, .globl)
  if (
    (language === "asm" || language === "s") &&
    /^\s*\.[a-zA-Z_]+/.test(line)
  ) {
    return [{ text: line, className: "text-emerald-400" }];
  }

  const hashComment = isHashCommentLanguage(language);
  const percentComment = isPercentCommentLanguage(language);

  let i = 0;
  const len = line.length;

  while (i < len) {
    const ch = line[i];
    const next = line[i + 1];

    // Single-line comments
    if (
      (ch === "/" && next === "/") ||
      (hashComment && ch === "#") ||
      (percentComment && ch === "%") ||
      ((language === "asm" || language === "s") && ch === ";")
    ) {
      tokens.push({ text: line.slice(i), className: "text-slate-500 italic" });
      break;
    }

    // Inline block comment /* ... */
    if (ch === "/" && next === "*") {
      const end = line.indexOf("*/", i + 2);
      if (end === -1) {
        tokens.push({ text: line.slice(i), className: "text-slate-500 italic" });
        break;
      }
      tokens.push({
        text: line.slice(i, end + 2),
        className: "text-slate-500 italic",
      });
      i = end + 2;
      continue;
    }

    // Strings ("...", '...', `...`)
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (line[j] === "\\") {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ text: line.slice(i, j), className: "text-amber-300" });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_$]/.test(line[i - 1]))) {
      let j = i;
      while (j < len && /[0-9a-fA-FxX._]/.test(line[j])) {
        j++;
      }
      tokens.push({ text: line.slice(i, j), className: "text-teal-300" });
      i = j;
      continue;
    }

    // Identifiers / keywords / function calls
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i;
      while (j < len && /[a-zA-Z0-9_$]/.test(line[j])) {
        j++;
      }
      const word = line.slice(i, j);
      if (KEYWORDS.has(word)) {
        tokens.push({ text: word, className: "text-cyan-400 font-medium" });
      } else if (TYPES.has(word)) {
        tokens.push({ text: word, className: "text-emerald-300" });
      } else if (line[j] === "(") {
        tokens.push({ text: word, className: "text-sky-300" });
      } else {
        tokens.push({ text: word, className: "text-slate-100" });
      }
      i = j;
      continue;
    }

    // Punctuation / whitespace
    let j = i + 1;
    while (
      j < len &&
      !/[a-zA-Z0-9_$"'\`/#%;]/.test(line[j])
    ) {
      j++;
    }
    tokens.push({ text: line.slice(i, j), className: "text-slate-400" });
    i = j;
  }

  return tokens;
}
