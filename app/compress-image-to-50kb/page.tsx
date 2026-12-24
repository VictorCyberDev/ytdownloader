import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Compress an Image to 50KB",
  description: "Set a 50 KB maximum for JPEG, PNG or WebP image output and verify the actual file size before export.",
};

export default function Page() {
  return <SeoToolPage
    title="Compress an Image to 50KB"
    description="Set a 50 KB maximum for JPEG, PNG or WebP image output and verify the actual file size before export."
    intro="Prepare an image against a 50 KB ceiling. MIZELO measures the exported file in bytes and tells you when the target is not met."
    sections={[{"heading":"Use the measured limit","body":"The 50 KB setting means up to 51,200 bytes. The tool evaluates the actual encoded output."},{"heading":"Balance size and quality","body":"JPEG and WebP quality settings influence output size. PNG is lossless and may not reach small file-size targets."},{"heading":"Check more than size","body":"Confirm dimensions, format and any destination-specific rules separately."}]}
    faqs={[{"heading":"Can I make a PNG under 50 KB?","body":"Sometimes, but not always. PNG encoding is lossless; MIZELO does not currently provide a dedicated lossless PNG optimizer."},{"heading":"Can I resize too?","body":"Yes. Set maximum width and height in the workspace. The image is scaled down proportionally and never enlarged."},{"heading":"Does a 50 KB result mean approved?","body":"No. File size is only one technical property and does not establish official acceptance."}]}
  />;
}
