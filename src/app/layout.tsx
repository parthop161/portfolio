import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/data";
import ThemeToggle, { themeInitScript } from "@/components/ThemeToggle";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${profile.name} — Data & AI Portfolio`, template: `%s · ${profile.name}` },
  description: profile.summary,
  openGraph: { title: `${profile.name} — Data & AI Portfolio`, description: profile.summary, type: "website" },
};

const nav = [
  ["Work", "/#experience"],
  ["Projects", "/#projects"],
  ["Playground", "/#playground"],
  ["Contact", "/#contact"],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
            <Link href="/" className="font-mono text-sm font-semibold">
              parth<span className="text-accent">.</span>sethi
            </Link>
            <div className="flex items-center gap-4 sm:gap-6">
              <nav className="flex gap-4 text-sm text-muted sm:gap-6">
                {nav.map(([label, href]) => (
                  <Link key={href} href={href} className="transition hover:text-fg max-sm:[&:nth-child(3)]:hidden">
                    {label}
                  </Link>
                ))}
              </nav>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-5">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-5 py-8 font-mono text-xs text-muted">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>Built with Next.js · Deployed on Vercel</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
