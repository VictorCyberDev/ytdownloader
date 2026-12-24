import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Batch Image Compressor — Prepare Multiple Images",
  description: "Compress and convert up to 30 JPEG, PNG and WebP images in one browser session, then download individually or as a ZIP.",
};

export default function Page() {
  return <SeoToolPage
    title="Batch Image Compressor — Prepare Multiple Images"
    description="Compress and convert up to 30 JPEG, PNG and WebP images in one browser session, then download individually or as a ZIP."
    intro="Prepare multiple supported images in one session. MIZELO processes a queue sequentially, reports per-file outcomes and lets you download results individually or together."
    sections={[{"heading":"Add a controlled batch","body":"The early release accepts up to 30 images, with a 30 MB per-file limit and decoded image safety limits."},{"heading":"Process independently","body":"Each file has its own status. A processing failure does not prevent you from preparing other queued files."},{"heading":"Export safely","body":"Download each result or create a ZIP when the combined output is within the 100 MB in-browser ZIP guard."}]}
    faqs={[{"heading":"How many images can I add?","body":"Up to 30 files in the current release."},{"heading":"What happens if one image fails?","body":"The failure is shown on that file. Other files in the queue can still be prepared."},{"heading":"Can I download a ZIP?","body":"Yes, for completed outputs within the current 100 MB ZIP safety limit."}]}
  />;
}
