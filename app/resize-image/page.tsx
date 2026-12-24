import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Resize Images Online — Keep Aspect Ratio",
  description: "Resize JPEG, PNG and WebP images by maximum width and height. Preserve proportions and avoid upscaling.",
};

export default function Page() {
  return <SeoToolPage
    title="Resize Images Online — Keep Aspect Ratio"
    description="Resize JPEG, PNG and WebP images by maximum width and height. Preserve proportions and avoid upscaling."
    intro="Set maximum pixel dimensions and let MIZELO scale an image down proportionally. The original aspect ratio is preserved and images are never enlarged."
    sections={[{"heading":"Set maximum width and height","body":"Enter one or both pixel limits. The output fits within both values while preserving proportions."},{"heading":"Crop only when needed","body":"Optional aspect-ratio crop presets change the composition before resizing. Review the result carefully."},{"heading":"Verify output dimensions","body":"MIZELO reports the actual dimensions of the prepared output. It does not infer DPI or print size."}]}
    faqs={[{"heading":"Does resizing stretch the image?","body":"No. The current resize flow preserves aspect ratio and does not upscale."},{"heading":"Can I set exact width and height?","body":"The current controls set maximum bounds, not arbitrary stretch-to-fit dimensions."},{"heading":"Does pixel size determine print quality?","body":"No. DPI/PPI metadata and print suitability are not currently written or verified."}]}
  />;
}
