import type { ReactNode } from "react";

type Section = { heading: string; body: string };
export function SeoToolPage({ title, description, intro, sections, faqs, children }: {
  title: string; description: string; intro: string; sections: Section[]; faqs: Section[]; children?: ReactNode;
}) {
  return <main className="seo-page">
    <div className="eyebrow">MIZELO IMAGE TOOLS</div>
    <h1>{title}</h1>
    <p className="seo-lede">{intro}</p><p className="seo-summary">{description}</p>
    <a className="button button-primary" href="/#workspace">Open the image workspace <span aria-hidden="true">↗</span></a>
    {children}
    <section><h2>How it works</h2>{sections.map((item) => <article key={item.heading}><h3>{item.heading}</h3><p>{item.body}</p></article>)}</section>
    <section><h2>Frequently asked questions</h2>{faqs.map((item) => <article key={item.heading}><h3>{item.heading}</h3><p>{item.body}</p></article>)}</section>
    <p className="seo-disclaimer">MIZELO measures the exported file's technical properties. It cannot guarantee acceptance by a website, institution, government office or application portal. Always confirm the current instructions from your destination.</p>
    <a href="/#workspace">Prepare an image with MIZELO →</a>
  </main>;
}
