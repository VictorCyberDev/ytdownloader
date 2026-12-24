import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Compress an Image to 20KB",
  description: "Prepare an image with a maximum 20 KB file-size target. Check actual output bytes and dimensions in your browser.",
};

export default function Page() {
  return <SeoToolPage
    title="Compress an Image to 20KB"
    description="Prepare an image with a maximum 20 KB file-size target. Check actual output bytes and dimensions in your browser."
    intro="Need an image under 20 KB? Set 20 KB as the maximum target, prepare the file and verify the actual output size before downloading."
    sections={[{"heading":"What 20 KB means","body":"MIZELO treats 1 KB as 1,024 bytes, so the maximum is 20,480 bytes. It checks the resulting Blob rather than estimating."},{"heading":"When 20 KB is not possible","body":"Complex photos, transparency and fixed dimensions can make very small targets impractical. Use a supported lossy format or explicitly reduce dimensions."},{"heading":"Verify the destination rules","body":"A 20 KB file may still fail a destination's dimension, format, DPI or content rules. Check all requirements independently."}]}
    faqs={[{"heading":"Can every image be compressed below 20 KB?","body":"No. Some files cannot meet that ceiling with the selected format and dimensions. The app reports when the target is not reached."},{"heading":"Will quality be preserved?","body":"Lossy JPEG and WebP encoding can reduce visual quality. Inspect the preview before using the output."},{"heading":"Is 20 KB exactly required?","body":"This page describes a maximum-size workflow, not an exact byte target. Follow the destination's own wording."}]}
  />;
}
