import type { Metadata } from "next";
import { OriginalPhotoChecker } from "../components/original-photo-checker";

export const metadata: Metadata = {
  title: "Official Photo Requirements Reference",
  description: "A source-linked reference to selected UK, US and Canadian digital passport photo requirements, with important unedited-original warnings.",
};

const sources = [
  {
    country: "United Kingdom",
    title: "Digital passport photo — online application",
    authority: "HM Passport Office / GOV.UK",
    rules: ["At least 600 px wide and 750 px high", "Between 50 KB and 10 MB", "Must be unaltered by computer software"],
    warning: "GOV.UK says not to crop a photo taken on your own device because cropping is done in the application. MIZELO's current conversion and compression workflow re-encodes images, so do not use it to prepare a UK passport submission.",
    url: "https://www.gov.uk/photos-for-passports",
  },
  {
    country: "United States",
    title: "Digital passport photo — online renewal only",
    authority: "U.S. Department of State",
    rules: ["JPG, JPEG, PNG, HEIC or HEIF", "Between 54 KB and 10 MB", "Original, unedited photo; no filters or digital changes"],
    warning: "The current MIZELO release does not accept HEIC/HEIF and re-encodes supported images. It is not a compliant preparation workflow for this use case.",
    url: "https://travel.state.gov/en/passports/renew-replace/online/upload-digital-photo.html",
  },
  {
    country: "Canada",
    title: "Digital passport photo — online renewal only",
    authority: "Immigration, Refugees and Citizenship Canada",
    rules: ["JPEG; portrait 3:2 aspect ratio", "1,200 × 1,800 px minimum; 3,000 × 4,500 px maximum (width × height)", "Between 200 KB and 5 MB", "Chin-to-crown measurement: 45%–50% of image height", "Original file must not be altered, cropped or edited"],
    warning: "MIZELO's processing re-encodes and can resize/crop files. Do not use transformed output for this submission. The read-only checker can assess file format, byte size, pixel dimensions and aspect ratio only. It cannot verify head measurements, prove the image is unedited or determine final acceptance.",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html",
  },
];

export default function RequirementsPage() {
  return <main className="seo-page">
    <div className="eyebrow">SOURCE-LINKED REFERENCE</div>
    <h1>Official photo requirements</h1>
    <p className="seo-lede">Selected digital passport-photo rules from official government sources. These requirements are not interchangeable across countries or application types.</p>
    <div className="requirements-warning"><strong>Important: do not edit these passport photos with MIZELO.</strong><p>The authorities below require original, unaltered photos for the listed digital workflows. MIZELO's current preparation process re-encodes images, so its output may violate those rules. This page is an information reference, not a compliance check.</p></div>
    <OriginalPhotoChecker />
    {sources.map((source) => <article className="requirement-source" key={source.country}>
      <span className="requirement-country">{source.country}</span>
      <h2>{source.title}</h2>
      <p>{source.authority}</p>
      <ul>{source.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
      <div className="requirement-caution">{source.warning}</div>
      <a href={source.url} target="_blank" rel="noreferrer">Read the official source ↗</a>
    </article>)}
    <p className="seo-disclaimer">Sources reviewed on 24 December 2026. Always re-open the official authority's page before applying. Requirements can change, and this reference does not establish photo acceptance.</p>
    <a href="/#workspace">Use MIZELO for general image preparation →</a>
  </main>;
}
