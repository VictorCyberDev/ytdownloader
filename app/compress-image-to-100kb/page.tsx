import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Compress an Image to 100KB",
  description: "Prepare photos under a 100 KB maximum. Convert JPEG, PNG or WebP and verify actual output size and dimensions.",
};

export default function Page() {
  return <SeoToolPage
    title="Compress an Image to 100KB"
    description="Prepare photos under a 100 KB maximum. Convert JPEG, PNG or WebP and verify actual output size and dimensions."
    intro="A 100 KB ceiling is common in online upload workflows, but every destination has its own rules. Prepare the file, measure the output and check the full requirement."
    sections={[{"heading":"Set a 100 KB maximum","body":"MIZELO uses a 102,400-byte ceiling and reports the actual result for each processed image."},{"heading":"Choose output dimensions","body":"Optional maximum width and height reduce pixel dimensions proportionally. No upscaling is performed."},{"heading":"Inspect before submitting","body":"Review the prepared preview and verify the destination's dimensions, format, DPI and image-content rules."}]}
    faqs={[{"heading":"Is 100 KB the same as 100,000 bytes?","body":"MIZELO uses 1 KB = 1,024 bytes, so 100 KB equals 102,400 bytes. Follow any different unit convention stated by your destination."},{"heading":"Can I batch process files?","body":"Yes. The early release supports a queue of up to 30 files and individual or ZIP downloads."},{"heading":"Does it work for passport photos?","body":"It can prepare supported image files technically, but it does not certify passport photo compliance. Some authorities prohibit editing or re-encoding."}]}
  />;
}
