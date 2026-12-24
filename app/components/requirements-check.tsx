"use client";

import { CSSProperties, useMemo, useState } from "react";

type PreparedImage = {
  id: string;
  fileName: string;
  bytes: number;
  width: number;
  height: number;
  format: string;
};

type Check = { label: string; state: "passed" | "attention" | "not-assessed"; detail: string };

const formatName = (value: string) => value === "image/jpeg" ? "JPEG" : value === "image/png" ? "PNG" : value === "image/webp" ? "WebP" : value;

export function RequirementsCheck({ images }: { images: PreparedImage[] }) {
  const [maxKb, setMaxKb] = useState("");
  const [minWidth, setMinWidth] = useState("");
  const [minHeight, setMinHeight] = useState("");
  const [maxWidth, setMaxWidth] = useState("");
  const [maxHeight, setMaxHeight] = useState("");
  const [format, setFormat] = useState("any");

  const checks = useMemo(() => images.map((image) => {
    const rules: Check[] = [];
    if (maxKb.trim()) {
      const limit = Number(maxKb) * 1024;
      rules.push(Number.isFinite(limit) && limit > 0
        ? { label: "File size", state: image.bytes <= limit ? "passed" : "attention", detail: `${(image.bytes / 1024).toFixed(1)} KB / maximum ${Number(maxKb)} KB` }
        : { label: "File size", state: "not-assessed", detail: "Enter a valid positive KB limit." });
    } else rules.push({ label: "File size", state: "not-assessed", detail: "No size rule supplied." });

    const dimensionRules = [
      { label: "Minimum width", value: minWidth, actual: image.width, compare: (a: number, b: number) => a >= b },
      { label: "Minimum height", value: minHeight, actual: image.height, compare: (a: number, b: number) => a >= b },
      { label: "Maximum width", value: maxWidth, actual: image.width, compare: (a: number, b: number) => a <= b },
      { label: "Maximum height", value: maxHeight, actual: image.height, compare: (a: number, b: number) => a <= b },
    ];
    for (const rule of dimensionRules) {
      if (!rule.value.trim()) continue;
      const expected = Number(rule.value);
      rules.push(Number.isInteger(expected) && expected > 0
        ? { label: rule.label, state: rule.compare(rule.actual, expected) ? "passed" : "attention", detail: `${rule.actual} px / required ${rule.label.startsWith("Minimum") ? "at least" : "at most"} ${expected} px` }
        : { label: rule.label, state: "not-assessed", detail: "Enter a positive whole number." });
    }
    if (format !== "any") rules.push({ label: "Format", state: image.format === format ? "passed" : "attention", detail: `${formatName(image.format)} / required ${formatName(format)}` });
    else rules.push({ label: "Format", state: "not-assessed", detail: "No format rule supplied." });
    return { ...image, rules, passed: rules.filter((item) => item.state === "passed").length, attention: rules.filter((item) => item.state === "attention").length };
  }), [images, maxKb, minWidth, minHeight, maxWidth, maxHeight, format]);

  if (!images.length) return null;
  return (
    <section aria-labelledby="requirements-check-title" style={{ marginTop: 24, padding: 20, border: "1px solid #e6e9ef", borderRadius: 14, background: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline", flexWrap: "wrap" }}>
        <div><p style={{ margin: 0, fontSize: 10, letterSpacing: ".13em", fontWeight: 800, color: "#687286" }}>TECHNICAL VALIDATION</p><h3 id="requirements-check-title" style={{ margin: "8px 0", fontSize: 19 }}>Check against your destination</h3></div>
        <span style={{ fontSize: 11, color: "#727b8b" }}>Custom rules · no invented presets</span>
      </div>
      <p style={{ margin: "0 0 16px", color: "#727b8b", fontSize: 12, lineHeight: 1.6 }}>Enter the limits from the destination’s official instructions. MIZELO checks measurable output properties only; it does not certify institutional acceptance.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 10 }}>
        <label style={{ fontSize: 11, color: "#596273" }}>Maximum size (KB)<input aria-label="Validation maximum size in KB" type="number" min="1" value={maxKb} onChange={(e) => setMaxKb(e.target.value)} placeholder="e.g. 100" style={fieldStyle}/></label>
        <label style={{ fontSize: 11, color: "#596273" }}>Minimum width (px)<input aria-label="Validation minimum width" type="number" min="1" value={minWidth} onChange={(e) => setMinWidth(e.target.value)} placeholder="Optional" style={fieldStyle}/></label>
        <label style={{ fontSize: 11, color: "#596273" }}>Minimum height (px)<input aria-label="Validation minimum height" type="number" min="1" value={minHeight} onChange={(e) => setMinHeight(e.target.value)} placeholder="Optional" style={fieldStyle}/></label>
        <label style={{ fontSize: 11, color: "#596273" }}>Maximum width (px)<input aria-label="Validation maximum width" type="number" min="1" value={maxWidth} onChange={(e) => setMaxWidth(e.target.value)} placeholder="Optional" style={fieldStyle}/></label>
        <label style={{ fontSize: 11, color: "#596273" }}>Maximum height (px)<input aria-label="Validation maximum height" type="number" min="1" value={maxHeight} onChange={(e) => setMaxHeight(e.target.value)} placeholder="Optional" style={fieldStyle}/></label>
        <label style={{ fontSize: 11, color: "#596273" }}>Required format<select aria-label="Validation required format" value={format} onChange={(e) => setFormat(e.target.value)} style={fieldStyle}><option value="any">Any supported</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></label>
      </div>
      <div style={{ marginTop: 18, display: "grid", gap: 10 }}>
        {checks.map((image) => <article key={image.id} style={{ borderTop: "1px solid #edf0f4", paddingTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}><strong style={{ fontSize: 12 }}>{image.fileName}</strong><span style={{ fontSize: 11, color: image.attention ? "#a35b13" : "#16845b" }}>{image.passed} passed · {image.attention} attention</span></div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 9 }}>
            {image.rules.map((rule) => <span key={rule.label} title={rule.detail} style={{ padding: "6px 8px", borderRadius: 7, background: rule.state === "passed" ? "#eaf6ef" : rule.state === "attention" ? "#fff3e5" : "#f1f3f6", color: rule.state === "passed" ? "#16734f" : rule.state === "attention" ? "#9b5715" : "#687286", fontSize: 10 }}>{rule.label}: {rule.state === "passed" ? "Passed" : rule.state === "attention" ? "Needs attention" : "Not assessed"}</span>)}
          </div>
        </article>)}
      </div>
      <p style={{ margin: "14px 0 0", color: "#727b8b", fontSize: 10 }}>Checks are based on the exported file’s actual byte count, encoded MIME type and measured pixel dimensions. DPI, image content, facial identity, background suitability and portal-specific rules are not assessed.</p>
    </section>
  );
}

const fieldStyle: CSSProperties = { display: "block", width: "100%", marginTop: 6, padding: "10px 11px", border: "1px solid #e1e5ec", borderRadius: 8, background: "#fff", color: "#171b25", font: "inherit", fontSize: 12 };
