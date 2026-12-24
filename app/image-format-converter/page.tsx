import type { Metadata } from "next";
import { SeoToolPage } from "../components/seo-tool-page";

export const metadata: Metadata = {
  title: "Image Format Converter — JPEG, PNG and WebP",
  description: "Convert images between JPEG, PNG and WebP in your browser. Check the actual output format and preview the result.",
};

export default function Page() {
  return <SeoToolPage
    title="Image Format Converter — JPEG, PNG and WebP"
    description="Convert images between JPEG, PNG and WebP in your browser. Check the actual output format and preview the result."
    intro="Convert supported images between JPEG, PNG and WebP. Check the actual encoded format, choose a JPEG background for transparent areas and download the prepared file."
    sections={[{"heading":"Select an output format","body":"Choose JPEG, PNG or WebP where the browser supports the requested encoder."},{"heading":"Handle transparency deliberately","body":"JPEG cannot preserve transparency. Select the background colour that replaces transparent pixels."},{"heading":"Confirm the actual output","body":"The tool verifies the resulting MIME type and offers a preview before download."}]}
    faqs={[{"heading":"Can I convert HEIC or TIFF?","body":"Not in this early release. Supported inputs are JPEG, PNG and WebP."},{"heading":"Will PNG transparency survive?","body":"It can be preserved when exporting to PNG or WebP. JPEG requires a solid background."},{"heading":"Is conversion lossless?","body":"Not necessarily. JPEG and WebP can be lossy; PNG uses browser lossless encoding."}]}
  />;
}
