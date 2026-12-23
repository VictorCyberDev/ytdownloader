import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MIZELO — Prepare images for their requirements",
    template: "%s | MIZELO",
  },
  description:
    "Prepare images for real file-size and format requirements. Compress, compare, and export with exact output measurements.",
  metadataBase: new URL("https://mizelo.example"),
  openGraph: {
    title: "MIZELO — Prepare images for their requirements",
    description: "Prepare. Check. Export.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="topbar">
            <a className="wordmark" href="/" aria-label="MIZELO home">
              <span className="brand-mark" aria-hidden="true">m</span>
              <span>MIZELO</span>
            </a>
            <nav aria-label="Main navigation">
              <a href="#workspace">Image tools</a>
              <a href="#how-it-works">How it works</a>
              <a href="#privacy">Privacy</a>
            </nav>
            <a className="topbar-cta" href="#workspace">Prepare an image <span aria-hidden="true">↗</span></a>
          </header>
          {children}
          <footer className="footer">
            <a className="wordmark" href="/"><span className="brand-mark" aria-hidden="true">m</span><span>MIZELO</span></a>
            <span>Prepare. Check. Export.</span>
            <span>© {new Date().getFullYear()} MIZELO. Working brand.</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
