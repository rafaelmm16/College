import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rafaelmm16.github.io/College/"),
  title: "Disciplinas da Faculdade | Rafael Merlo",
  description:
    "Portfólio acadêmico organizado com 19 repositórios de disciplinas, pré-visualização de código, projetos integradores e estudos realizados durante a graduação em Sistemas de Informação.",
  keywords: [
    "Sistemas de Informação",
    "Portfólio Acadêmico",
    "Rafael Merlo",
    "Disciplinas",
    "Estrutura de Dados",
    "Compiladores",
    "TypeScript",
    "C",
    "Python",
    "Java",
  ],
  authors: [{ name: "Rafael Merlo", url: "https://github.com/rafaelmm16" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://rafaelmm16.github.io/College/",
    siteName: "Disciplinas da Faculdade | Rafael Merlo",
    title: "Disciplinas da Faculdade | Rafael Merlo",
    description:
      "Acervo interativo com 19 repositórios da graduação em Sistemas de Informação, incluindo pré-visualização de README, arquivos e código-fonte.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Disciplinas da Faculdade | Rafael Merlo",
    description:
      "Portfólio acadêmico com 19 repositórios de disciplinas da graduação em Sistemas de Informação.",
  },
};

const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('theme');
      var mode = (stored === 'light' || stored === 'dark' || stored === 'system') ? stored : 'system';
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var isDark = mode === 'dark' || (mode === 'system' && prefersDark);
      document.documentElement.classList.toggle('dark', isDark);
      document.documentElement.dataset.themeMode = mode;
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta
          name="theme-color"
          content="#f4f8fb"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#060b14"
          media="(prefers-color-scheme: dark)"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#f4f8fb] font-sans text-slate-900 antialiased transition-colors duration-200 selection:bg-cyan-200/70 selection:text-cyan-950 dark:bg-[#060b14] dark:text-slate-100 dark:selection:bg-cyan-500/30 dark:selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
