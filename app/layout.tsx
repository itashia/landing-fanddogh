import type { Metadata } from "next";
import "./globals.css";

// This sandbox has no outbound access to fonts.googleapis.com, so the
// build falls back to a system Persian stack here. In a real project,
// drop your licensed Estedad.woff2 / Rokh.woff2 files into app/fonts and
// load them with next/font/local, e.g.:
//
//   import localFont from "next/font/local";
//   const estedad = localFont({
//     src: "./fonts/Estedad-Variable.woff2",
//     variable: "--font-estedad",
//     display: "swap",
//   });
//
// then add `${estedad.variable}` to the <html> className below.
// globals.css already wires up --font-estedad / --font-rokh, so no other
// changes are needed once the font files are in place.

export const metadata: Metadata = {
  title: "فندق | سیستم‌عامل هوشمند مسیر کنکور",
  description:
    "فندق دستیار هوش مصنوعی کنکور است؛ برنامه‌ریزی هوشمند، تحلیل آزمون، مشاور هوشمند و پیگیری پیشرفت، همه در یک اپلیکیشن.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('fandogh-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
