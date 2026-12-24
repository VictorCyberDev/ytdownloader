import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MIZELO — Prepare images for their requirements",
    template: "%s | MIZELO",
  },
  description:
    "Prepare images for real file-size and format requirements. Compress, compare, and export with exact output measurements.",
  openGraph: {
    title: "MIZELO — Prepare images for their requirements",
    description: "Prepare. Check. Export.",
    type: "website",
  },
  robots: process.env.NEXT_PUBLIC_SITE_URL ? { index: true, follow: true } : { index: false, follow: true },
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
              <a href="/image-compressor/">Image tools</a>
              <a href="/requirements/">Requirements</a>
              <a href="/#how-it-works">How it works</a>
              <a href="/#privacy">Privacy</a>
            </nav>
            <a className="topbar-cta" href="#workspace">Prepare an image <span aria-hidden="true">↗</span></a>
          </header>
          {children}
          <footer className="footer">
            <a className="wordmark" href="/"><span className="brand-mark" aria-hidden="true">m</span><span>MIZELO</span></a>
            <span>Prepare. Check. Export.</span>
            <nav aria-label="Image tools"><a href="/image-compressor/">Compressor</a> · <a href="/compress-image-to-20kb/">20 KB</a> · <a href="/compress-image-to-50kb/">50 KB</a> · <a href="/compress-image-to-100kb/">100 KB</a> · <a href="/compress-image-to-200kb/">200 KB</a> · <a href="/resize-image/">Resize</a> · <a href="/image-format-converter/">Convert</a> · <a href="/batch-image-compressor/">Batch</a> · <a href="/requirements/">Requirements</a></nav>
            <span>© {new Date().getFullYear()} MIZELO. Working brand.</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
