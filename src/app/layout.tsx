import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/lib/data";
import ThemeToggle, { themeInitScript } from "@/components/ThemeToggle";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });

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
      <body className={`${geistSans.variable} ${geistMono.variable} ${display.variable} antialiased`}>
        <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
            <Link href="/" className="font-mono text-sm font-bold">
              <span className="gradient-text">parth</span>
              <span className="text-[var(--c3)]">.</span>sethi
            </Link>
            <div className="flex items-center gap-4 sm:gap-6">
              <nav className="flex gap-1 text-sm font-medium text-muted sm:gap-3">
                {nav.map(([label, href]) => (
                  <Link key={href} href={href} className="rounded-full px-2 py-1 transition hover:bg-accent/10 hover:text-accent max-sm:[&:nth-child(3)]:hidden">
                    {label}
                  </Link>
                ))}
              </nav>
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="rainbow mx-auto max-w-5xl px-5">{children}</main>
        <footer className="border-t-4 border-transparent [border-image:linear-gradient(90deg,var(--c1),var(--c2),var(--c3),var(--c4),var(--c5))_1]">
          <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-5 py-8 font-mono text-xs text-muted">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>Built with Next.js · Deployed on Vercel</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
