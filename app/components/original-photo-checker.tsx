"use client";

import { useState } from "react";

type Profile = "uk" | "us" | "ca";
type Check = { label: string; status: "pass" | "attention" | "not-assessed"; detail: string };

const profiles: Record<Profile, { name: string; minBytes: number; maxBytes: number; formats: string[]; minWidth?: number; maxWidth?: number; minHeight?: number; maxHeight?: number; aspect?: number }> = {
  uk: { name: "United Kingdom — digital passport", minBytes: 50 * 1024, maxBytes: 10 * 1024 * 1024, formats: [], minWidth: 600, minHeight: 750 },
  us: { name: "United States — online passport renewal", minBytes: 54 * 1024, maxBytes: 10 * 1024 * 1024, formats: ["image/jpeg", "image/png", "image/heic", "image/heif"] },
  ca: { name: "Canada — online passport renewal", minBytes: 200 * 1024, maxBytes: 5 * 1024 * 1024, formats: ["image/jpeg"], minWidth: 1200, maxWidth: 3000, minHeight: 1800, maxHeight: 4500, aspect: 2 / 3 },
};

const size = (bytes: number) => bytes < 1024 * 1024 ? (bytes / 1024).toFixed(1) + " KB" : (bytes / (1024 * 1024)).toFixed(2) + " MB";

export function OriginalPhotoChecker() {
  const [profile, setProfile] = useState<Profile>("uk");
  const [checks, setChecks] = useState<Check[]>([]);
  const [fileName, setFileName] = useState("");
  const [working, setWorking] = useState(false);

  const inspect = async (file?: File) => {
    setChecks([]);
    setFileName(file?.name ?? "");
    if (!file) return;
    setWorking(true);
    const rule = profiles[profile];
    const results: Check[] = [];
    results.push({ label: "File size", status: file.size >= rule.minBytes && file.size <= rule.maxBytes ? "pass" : "attention", detail: size(file.size) + " / " + size(rule.minBytes) + "–" + size(rule.maxBytes) });
    results.push(rule.formats.length ? { label: "File format", status: rule.formats.includes(file.type) ? "pass" : "attention", detail: (file.type || "Unknown MIME type") + " / expected " + rule.formats.join(", ") } : { label: "File format", status: "not-assessed", detail: "The cited official page does not specify a digital file format." });
    try {
      const bitmap = await createImageBitmap(file);
      const width = bitmap.width;
      const height = bitmap.height;
      bitmap.close();
      if (rule.minWidth) results.push({ label: "Pixel width", status: width >= rule.minWidth && (!rule.maxWidth || width <= rule.maxWidth) ? "pass" : "attention", detail: width + " px / " + rule.minWidth + (rule.maxWidth ? "–" + rule.maxWidth : "+") + " px" });
      if (rule.minHeight) results.push({ label: "Pixel height", status: height >= rule.minHeight && (!rule.maxHeight || height <= rule.maxHeight) ? "pass" : "attention", detail: height + " px / " + rule.minHeight + (rule.maxHeight ? "–" + rule.maxHeight : "+") + " px" });
      if (rule.aspect) {
        const actual = width / height;
        results.push({ label: "Aspect ratio", status: Math.abs(actual - rule.aspect) < 0.005 ? "pass" : "attention", detail: width + " × " + height + " px / portrait 2:3" });
      }
    } catch {
      results.push({ label: "Pixel dimensions", status: "not-assessed", detail: "This browser could not decode the original format. Dimensions were not checked." });
    }
    results.push({ label: "Unedited original", status: "not-assessed", detail: "Software cannot establish from file metadata alone whether a photo has been altered." });
    results.push({ label: "Photo content and acceptance", status: "not-assessed", detail: "Face size, pose, background, lighting, image age and authority review are not assessed." });
    setChecks(results);
    setWorking(false);
  };

  const selected = profiles[profile];
  return <section className="original-checker" aria-labelledby="original-checker-title">
    <div className="eyebrow">READ-ONLY ORIGINAL FILE CHECK</div>
    <h2 id="original-checker-title">Inspect without changing the photo</h2>
    <p>Select the application type and a source image. MIZELO reads file metadata and decodes dimensions in your browser; it does not re-encode, crop, resize or upload this file.</p>
    <label htmlFor="original-profile">Application</label>
    <select id="original-profile" value={profile} onChange={(event) => { const next = event.target.value as Profile; setProfile(next); setChecks([]); setFileName(""); }}>
      <option value="uk">United Kingdom — digital passport</option>
      <option value="us">United States — online passport renewal</option>
      <option value="ca">Canada — online passport renewal</option>
    </select>
    <p className="checker-range">Official machine-checkable rules currently listed: {selected.minWidth ? selected.minWidth + "–" + (selected.maxWidth ?? "no published maximum") + " px width; " : "no pixel width stated; "}{size(selected.minBytes)}–{size(selected.maxBytes)}.</p>
    <label htmlFor="original-photo-file">Choose original photo</label>
    <input id="original-photo-file" type="file" accept=".jpg,.jpeg,.png,.heic,.heif,image/jpeg,image/png,image/heic,image/heif" onChange={(event) => void inspect(event.target.files?.[0])} />
    {working && <p role="status">Inspecting original file…</p>}
    {fileName && <><strong className="checker-filename">{fileName}</strong><div className="checker-results">{checks.map((item) => <div key={item.label} className="checker-row"><span>{item.label}</span><b className={"checker-" + item.status}>{item.status === "pass" ? "Passed" : item.status === "attention" ? "Attention" : "Not assessed"}</b><small>{item.detail}</small></div>)}</div></>}
    <p className="checker-warning"><strong>Critical:</strong> UK, US and Canadian passport photo instructions require an original/unaltered photo for the listed digital workflows. This read-only check does not prove that condition and cannot guarantee acceptance. Do not run the image-preparation tool on these photos.</p>
  </section>;
}
