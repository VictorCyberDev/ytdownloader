import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Compress an Image to 200KB",
  description: "Prepare images to a maximum 200 KB file size using browser-based JPEG, PNG and WebP conversion.",
};

export default function Page() {
  return <SeoToolPage
    title="Compress an Image to 200KB"
    description="Prepare images to a maximum 200 KB file size using browser-based JPEG, PNG and WebP conversion."
    intro="Prepare larger images against a 200 KB maximum while keeping control over format, dimensions and measured output size."
    sections={[{"heading":"Measure the exported file","body":"The 200 KB setting is 204,800 bytes. The tool checks the actual encoded file."},{"heading":"Tune dimensions and quality","body":"Set maximum pixel dimensions and a quality preference for JPEG or WebP. PNG uses lossless browser encoding."},{"heading":"Review each output","body":"The queue shows each file's result, output size and preview before individual or ZIP export."}]}
    faqs={[{"heading":"Can I compress multiple images?","body":"Yes. Add up to 30 supported images and process them sequentially."},{"heading":"Does it keep image dimensions?","body":"By default it keeps dimensions. You can optionally set maximum width and height or choose a crop ratio."},{"heading":"Will it pass an online form?","body":"Only if it meets all of that form's requirements. A size check alone is not a compliance guarantee."}]}
  />;
}
