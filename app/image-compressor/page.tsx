import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Online Image Compressor — Reduce Image File Size",
  description: "Compress JPEG, PNG and WebP images in your browser. Set a maximum file size and inspect the actual exported bytes before downloading.",
};

export default function Page() {
  return <SeoToolPage
    title="Online Image Compressor — Reduce Image File Size"
    description="Compress JPEG, PNG and WebP images in your browser. Set a maximum file size and inspect the actual exported bytes before downloading."
    intro="Reduce image file size without guessing. Choose a maximum output size, select a supported format, and inspect the measured result before you download."
    sections={[{"heading":"Set a real maximum","body":"Choose a KB ceiling or leave it unset. MIZELO measures the encoded output and reports when the limit cannot be reached."},{"heading":"Choose your format","body":"Export JPEG, PNG or WebP when your browser supports the selected encoder. JPEG does not retain transparency."},{"heading":"Review before export","body":"Compare the original and prepared previews, check output dimensions and download one file or a ZIP."}]}
    faqs={[{"heading":"Does compression always reach my target?","body":"No. Some images cannot meet a requested size at acceptable quality or without resizing. MIZELO reports failure rather than claiming a false pass."},{"heading":"Are my images uploaded?","body":"Image processing is designed to happen in your browser. Review the privacy notice and avoid sensitive files during this preview."},{"heading":"Does this guarantee portal acceptance?","body":"No. It measures technical output properties only. The destination's current instructions remain authoritative."}]}
  />;
}
