"use client";

import { ChangeEvent, DragEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { zipSync } from "fflate";
import { RequirementsCheck } from "./components/requirements-check";

type OutputFormat = "image/jpeg" | "image/png" | "image/webp";
type Job = {
  id: string;
  file: File;
  status: "ready" | "processing" | "done" | "error";
  output?: Blob;
  outputName?: string;
  outputBytes?: number;
  outputWidth?: number;
  outputHeight?: number;
  reduction?: number;
  error?: string;
  retryable?: boolean;
  previewUrl?: string;
  outputPreviewUrl?: string;
};
type WorkerResponse = {
  id: string;
  ok: boolean;
  blob?: Blob;
  width?: number;
  height?: number;
  error?: string;
};

const ACCEPTED = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILES = 30;
const MAX_INPUT_BYTES = 30 * 1024 * 1024;
const MAX_ZIP_BYTES = 100 * 1024 * 1024;
const formatLabel = (type: string) => type === "image/jpeg" ? "JPG" : type === "image/png" ? "PNG" : "WebP";
const formatBytes = (bytes: number) => bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
const extension = (type: string) => type === "image/jpeg" ? "jpg" : type === "image/png" ? "png" : "webp";

function detectSignature(bytes: Uint8Array, type: string) {
  if (type === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === "image/png") return bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  if (type === "image/webp") return String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  return false;
}

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [targetKb, setTargetKb] = useState("100");
  const [format, setFormat] = useState<OutputFormat>("image/jpeg");
  const [jpegBackground, setJpegBackground] = useState("#ffffff");
  const [maxWidth, setMaxWidth] = useState("");
  const [maxHeight, setMaxHeight] = useState("");
  const [cropRatio, setCropRatio] = useState("original");
  const [quality, setQuality] = useState(82);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [notice, setNotice] = useState("");
  const [zipBusy, setZipBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const workerRef = useRef<Worker | null>(null);
  const previewUrlsRef = useRef(new Set<string>());

  useEffect(() => {
    workerRef.current = new Worker(new URL("../workers/image.worker.ts", import.meta.url), { type: "module" });
    return () => {
      workerRef.current?.terminate();
      previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      previewUrlsRef.current.clear();
    };
    // Worker lifecycle is intentionally tied to component mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const completed = useMemo(() => jobs.filter((job) => job.status === "done" && job.output), [jobs]);
  const totalOriginal = completed.reduce((sum, job) => sum + job.file.size, 0);
  const totalOutput = completed.reduce((sum, job) => sum + (job.outputBytes ?? 0), 0);
  const reduction = totalOriginal > 0 ? (1 - totalOutput / totalOriginal) * 100 : 0;

  const addFiles = useCallback(async (incoming: FileList | File[]) => {
    const incomingList = Array.from(incoming);
    const available = Math.max(0, MAX_FILES - jobs.length);
    const list = incomingList.slice(0, available);
    const next: Job[] = [];
    for (const file of list) {
      const id = crypto.randomUUID();
      if (!ACCEPTED.includes(file.type)) {
        next.push({ id, file, status: "error", error: "Unsupported format. Choose a JPEG, PNG or WebP image." });
        continue;
      }
      if (file.size > MAX_INPUT_BYTES) {
        next.push({ id, file, status: "error", error: "This file exceeds the 30 MB per-image limit for this early release." });
        continue;
      }
      const signature = new Uint8Array(await file.slice(0, 16).arrayBuffer());
      if (!detectSignature(signature, file.type)) {
        next.push({ id, file, status: "error", error: "The file content does not match its declared image format." });
        continue;
      }
      const previewUrl = URL.createObjectURL(file);
      previewUrlsRef.current.add(previewUrl);
      next.push({ id, file, status: "ready", previewUrl });
    }
    setJobs((current) => [...current, ...next].slice(0, MAX_FILES));
    setNotice(incomingList.length > available ? `Added ${next.length} file(s). The ${MAX_FILES}-file queue limit was reached; ${incomingList.length - available} file(s) were not added.` : next.length ? `${next.length} file(s) added. Up to ${MAX_FILES} files can be queued.` : "");
  }, [jobs.length]);

  const onInput = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) void addFiles(event.target.files);
    event.target.value = "";
  };
  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void addFiles(event.dataTransfer.files);
  };

  const processOne = (job: Job, targetBytes: number | null) => new Promise<WorkerResponse>((resolve) => {
    const worker = workerRef.current;
    if (!worker) return resolve({ id: job.id, ok: false, error: "Image worker is unavailable. Reload the page and try again." });
    const onMessage = (event: MessageEvent<WorkerResponse>) => {
      if (event.data.id !== job.id) return;
      worker.removeEventListener("message", onMessage);
      worker.removeEventListener("error", onWorkerError);
      resolve(event.data);
    };
    const onWorkerError = () => {
      worker.removeEventListener("message", onMessage);
      worker.removeEventListener("error", onWorkerError);
      worker.terminate();
      workerRef.current = new Worker(new URL("../workers/image.worker.ts", import.meta.url), { type: "module" });
      resolve({ id: job.id, ok: false, error: "The image processor stopped unexpectedly. The worker has been restarted; try this file again." });
    };
    worker.addEventListener("message", onMessage);
    worker.addEventListener("error", onWorkerError, { once: true });
    worker.postMessage({ id: job.id, file: job.file, outputType: format, targetBytes, quality: quality / 100, jpegBackground, maxWidth: maxWidth.trim() ? Number(maxWidth) : null, maxHeight: maxHeight.trim() ? Number(maxHeight) : null, cropRatio: cropRatio === "original" ? null : Number(cropRatio) });
  });

  const processAll = async () => {
    const queue = jobs.filter((job) => job.status === "ready");
    if (!queue.length || busy) return;
    const parsed = targetKb.trim() === "" ? null : Number(targetKb);
    if (parsed !== null && (!Number.isFinite(parsed) || parsed <= 0 || parsed > 102400)) {
      setNotice("Enter a valid maximum file size between 1 KB and 100 MB, or leave it blank.");
      return;
    }
    const parsedWidth = maxWidth.trim() ? Number(maxWidth) : null;
    const parsedHeight = maxHeight.trim() ? Number(maxHeight) : null;
    if ((parsedWidth !== null && (!Number.isInteger(parsedWidth) || parsedWidth < 1 || parsedWidth > 12000)) || (parsedHeight !== null && (!Number.isInteger(parsedHeight) || parsedHeight < 1 || parsedHeight > 12000))) {
      setNotice("Maximum dimensions must be whole numbers between 1 and 12,000 pixels.");
      return;
    }
    setBusy(true);
    setNotice("");
    const usedNames = new Set(jobs.map((job) => job.outputName).filter((name): name is string => Boolean(name)));
    for (const job of queue) {
      setJobs((current) => current.map((item) => item.id === job.id ? { ...item, status: "processing", error: undefined } : item));
      try {
        const result = await processOne(job, parsed === null ? null : Math.floor(parsed * 1024));
        if (!result.ok || !result.blob) throw new Error(result.error || "Processing failed.");
        if (result.blob.type !== format) throw new Error("Your browser could not encode the selected output format. Choose another format.");
        const outputBytes = result.blob.size;
        const outputPreviewUrl = URL.createObjectURL(result.blob);
        previewUrlsRef.current.add(outputPreviewUrl);
        const targetBytes = parsed === null ? null : Math.floor(parsed * 1024);
        const baseName = `${job.file.name.replace(/\.[^.]+$/, "")}-mizelo`;
        let outputName = `${baseName}.${extension(format)}`;
        let suffix = 2;
        while (usedNames.has(outputName)) outputName = `${baseName}-${suffix++}.${extension(format)}`;
        usedNames.add(outputName);
        setJobs((current) => current.map((item) => item.id === job.id ? {
          ...item, status: "done", output: result.blob, outputName, outputBytes,
          outputWidth: result.width, outputHeight: result.height,
          reduction: (1 - outputBytes / job.file.size) * 100,
          previewUrl: item.previewUrl, outputPreviewUrl,
          error: targetBytes !== null && outputBytes > targetBytes ? "Target not reached. The best available output is shown; it still exceeds your limit." : undefined,
          retryable: false,
        } : item));
      } catch (error) {
        setJobs((current) => current.map((item) => item.id === job.id ? { ...item, status: "error", retryable: true, error: error instanceof Error ? error.message : "Unknown processing error." } : item));
      }
    }
    setBusy(false);
  };

  const downloadOne = (job: Job) => {
    if (!job.output || !job.outputName) return;
    const url = URL.createObjectURL(job.output);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = job.outputName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    // Do not revoke synchronously: some browsers start consuming the Blob URL
    // after the click handler returns. The browser releases it on page teardown
    // if the user leaves before this conservative cleanup window.
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  const downloadZip = async () => {
    if (!completed.length || zipBusy) return;
    const zipSize = completed.reduce((sum, job) => sum + (job.outputBytes ?? 0), 0);
    if (zipSize > MAX_ZIP_BYTES) {
      setNotice("This batch is too large for a safe in-browser ZIP in the current release. Download completed files individually.");
      return;
    }
    setZipBusy(true);
    try {
      const entries: Record<string, Uint8Array> = {};
      for (const job of completed) {
        if (job.output && job.outputName) entries[job.outputName] = new Uint8Array(await job.output.arrayBuffer());
      }
      const zipped = zipSync(entries, { level: 6 });
      const zipBytes = new Uint8Array(zipped.length);
      zipBytes.set(zipped);
      const url = URL.createObjectURL(new Blob([zipBytes.buffer as ArrayBuffer], { type: "application/zip" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "mizelo-prepared-images.zip";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      setNotice("ZIP creation failed. You can still download completed files individually.");
    } finally {
      setZipBusy(false);
    }
  };

  const removeJob = (id: string) => setJobs((current) => {
    const job = current.find((item) => item.id === id);
    if (job?.previewUrl) {
      URL.revokeObjectURL(job.previewUrl);
      previewUrlsRef.current.delete(job.previewUrl);
    }
    if (job?.outputPreviewUrl) {
      URL.revokeObjectURL(job.outputPreviewUrl);
      previewUrlsRef.current.delete(job.outputPreviewUrl);
    }
    return current.filter((item) => item.id !== id);
  });
  const clearAll = () => {
    jobs.forEach((job) => {
      if (job.previewUrl) {
        URL.revokeObjectURL(job.previewUrl);
        previewUrlsRef.current.delete(job.previewUrl);
      }
      if (job.outputPreviewUrl) {
        URL.revokeObjectURL(job.outputPreviewUrl);
        previewUrlsRef.current.delete(job.outputPreviewUrl);
      }
    });
    setJobs([]);
    setNotice("");
  };

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> IMAGE PREPARATION, WITHOUT THE GUESSWORK</div>
          <h1>Make your image<br /><span>fit the requirement.</span></h1>
          <p className="hero-lede">Set a file-size limit. Choose your format. See exactly what you’ll download. No repeated exporting, no guesswork.</p>
          <div className="hero-actions"><a className="button button-primary" href="#workspace">Prepare an image <span>↗</span></a><span className="micro-trust"><span className="trust-check">✓</span> No account required</span></div>
          <div className="hero-proof"><div><strong>01</strong><span>Prepare</span></div><i /><div><strong>02</strong><span>Check</span></div><i /><div><strong>03</strong><span>Export</span></div></div>
        </div>
        <div className="hero-art" aria-label="Illustration of an image being prepared to a file-size requirement">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-card art-back"><span className="art-label">ORIGINAL</span><div className="art-photo photo-back"><span /></div><div className="art-file"><span>JPG</span><b>4.8 MB</b></div></div>
          <div className="art-card art-front"><span className="art-label">READY TO EXPORT</span><div className="art-photo photo-front"><span /></div><div className="art-file"><span className="file-green">JPG</span><b>96 KB</b><em>✓</em></div></div>
          <div className="art-float"><span className="float-check">✓</span><span><b>Under 100 KB</b><small>Requirement met</small></span></div>
          <div className="art-caption">Illustrative workflow preview.</div>
        </div>
      </section>

      <section className="workspace-section" id="workspace">
        <div className="section-heading">
          <div><div className="eyebrow">THE PREPARATION WORKSPACE</div><h2>Your image. Your requirements.</h2><p>Everything you need to prepare and inspect your files in one place.</p></div>
          <div className="supported-formats"><span>SUPPORTED FORMATS</span><b>JPG</b><b>PNG</b><b>WEBP</b></div>
        </div>
        <div className="workspace">
          <div className="workspace-main">
            <div className="workspace-topline"><div><span className="step-number">01</span><strong>Add your images</strong></div><span className="file-limit">Up to {MAX_FILES} files · 30 MB each</span></div>
            <div className={`dropzone ${dragging ? "dropzone-active" : ""}`} onDragOver={(event) => { event.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop} onClick={() => inputRef.current?.click()} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") inputRef.current?.click(); }} aria-label="Choose images or drag and drop">
              <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={onInput} />
              <div className="upload-icon"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 15.5v3A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
              <strong>Drop your images here</strong><span>or <u>browse files</u> from your device</span><small>JPEG, PNG or WebP · Maximum 30 MB per file</small>
            </div>
            {jobs.length > 0 && <div className="queue">
              <div className="queue-heading"><strong>{jobs.length} {jobs.length === 1 ? "image" : "images"} in your workspace</strong><button className="text-button" onClick={clearAll} disabled={busy}>Clear all</button></div>
              {jobs.map((job) => <div className="file-row" key={job.id}>
                <div className="file-thumb" title="Original">{job.previewUrl ? <img src={job.previewUrl} alt="" /> : <span>IMG</span>}</div>{job.outputPreviewUrl && <div className="file-thumb output-thumb" title="Prepared preview"><img src={job.outputPreviewUrl} alt="" /></div>}
                <div className="file-info"><strong title={job.file.name}>{job.file.name}</strong><span>{formatBytes(job.file.size)} · {formatLabel(job.file.type)}</span>{job.status === "error" && <small className="error-text">{job.error}</small>}{job.status === "done" && job.error && <small className="warning-text">{job.error}</small>}</div>
                <div className="file-result">{job.status === "ready" && <span className="status status-ready">Ready</span>}{job.status === "processing" && <span className="status status-running">Working…</span>}{job.status === "error" && <><span className="status status-error">Failed</span>{job.retryable && <button className="download-link" disabled={busy} onClick={() => setJobs((current) => current.map((item) => item.id === job.id ? { ...item, status: "ready", retryable: false, error: undefined } : item))}>Retry ↻</button>}</> }{job.status === "done" && <><span className="status status-done">Prepared</span><b>{formatBytes(job.outputBytes ?? 0)}</b><small>{job.outputWidth} × {job.outputHeight}</small><button className="download-link" onClick={() => downloadOne(job)}>Download ↓</button></>}</div>
                <button className="remove-button" onClick={() => removeJob(job.id)} aria-label={`Remove ${job.file.name}`} disabled={busy}>×</button>
              </div>)}
            </div>}
            {notice && <div className="notice" role="status">{notice}</div>}
            {completed.length > 0 && <div className="result-summary"><div><span>COMPLETED FILES</span><strong>{completed.length} / {jobs.length}</strong></div><div><span>COMBINED SIZE</span><strong>{formatBytes(totalOutput)}</strong></div><div><span>{reduction >= 0 ? "SIZE REDUCTION" : "SIZE INCREASE"}</span><strong>{Math.abs(reduction).toFixed(1)}%</strong></div><button className="button button-secondary" onClick={downloadZip} disabled={zipBusy}>{zipBusy ? "Creating ZIP…" : "Download all (.zip) ↓"}</button></div>}
          <RequirementsCheck images={completed.map((job) => ({ id: job.id, fileName: job.outputName ?? job.file.name, bytes: job.outputBytes ?? 0, width: job.outputWidth ?? 0, height: job.outputHeight ?? 0, format: job.output?.type ?? "" }))} />
          </div>
          <aside className="settings-panel">
            <div className="settings-heading"><span className="step-number">02</span><strong>Set your requirements</strong></div>
            <label className="field-label" htmlFor="target-size">Maximum file size <span>OPTIONAL</span></label>
            <div className="size-input-wrap"><input id="target-size" inputMode="decimal" type="number" min="1" max="102400" value={targetKb} onChange={(event) => setTargetKb(event.target.value)} /><span>KB</span></div>
            <div className="quick-sizes">{["20","50","100","200"].map((value) => <button key={value} className={targetKb === value ? "quick-size active" : "quick-size"} onClick={() => setTargetKb(value)}>{value} KB</button>)}</div>
            <p className="field-help">Set a maximum, not an exact byte count. We measure the actual output. 1 KB = 1,024 bytes.</p>
            <div className="field-divider" />
            <label className="field-label">Maximum dimensions <span>OPTIONAL · KEEP ASPECT RATIO</span></label>
            <div className="dimension-inputs"><label className="size-input-wrap"><input aria-label="Maximum width in pixels" inputMode="numeric" type="number" min="1" max="12000" placeholder="Width" value={maxWidth} onChange={(event) => setMaxWidth(event.target.value)} /><span>px W</span></label><label className="size-input-wrap"><input aria-label="Maximum height in pixels" inputMode="numeric" type="number" min="1" max="12000" placeholder="Height" value={maxHeight} onChange={(event) => setMaxHeight(event.target.value)} /><span>px H</span></label></div>
            <p className="field-help">The image is scaled down to fit within both limits. It is never enlarged or stretched. Leave both blank to keep original dimensions.</p>
            <label className="field-label" htmlFor="crop-ratio">Crop to aspect ratio <span>OPTIONAL · CENTER CROP</span></label>
            <select id="crop-ratio" className="select-input" value={cropRatio} onChange={(event) => setCropRatio(event.target.value)}><option value="original">Keep original</option><option value="1">Square · 1:1</option><option value="1.3333333333">Landscape · 4:3</option><option value="1.5">Photo · 3:2</option><option value="1.7777777778">Widescreen · 16:9</option></select>
            <p className="field-help">Center crop removes image edges to match the selected ratio. Review the preview before downloading; important content may be cropped out.</p>
            <div className="field-divider" />
            <label className="field-label" htmlFor="format">Output format</label>
            <select id="format" className="select-input" value={format} onChange={(event) => setFormat(event.target.value as OutputFormat)}><option value="image/jpeg">JPEG — smaller photos</option><option value="image/webp">WebP — modern web</option><option value="image/png">PNG — transparency</option></select>
            {format === "image/jpeg" && <><label className="field-label" htmlFor="jpeg-background">Background for transparent areas</label><div className="size-input-wrap"><input id="jpeg-background" type="color" value={jpegBackground} onChange={(event) => setJpegBackground(event.target.value)} aria-label="JPEG background color" /></div><p className="field-help">JPEG cannot preserve transparency. Choose the background that replaces transparent pixels.</p></>}
            <div className="field-divider" />
            <div className="quality-heading"><label className="field-label" htmlFor="quality">Quality preference</label><strong>{quality}%</strong></div>
            <input className="quality-slider" id="quality" type="range" min="20" max="95" value={quality} onChange={(event) => setQuality(Number(event.target.value))} disabled={format === "image/png"} />
            <p className="field-help">{format === "image/png" ? "PNG output uses lossless browser encoding. Quality control is not applicable." : "Higher quality usually creates a larger file. The size limit takes priority when set."}</p>
            <button className="button button-primary process-button" onClick={processAll} disabled={busy || !jobs.some((job) => job.status === "ready")}>{busy ? <><span className="spinner" /> Preparing images…</> : <>Prepare images <span>→</span></>}</button>
            <div className="settings-footnote"><span className="shield-icon">⌑</span><span>Processing is designed to run on your device. Network-level privacy verification is still required before launch.</span></div>
          </aside>
        </div>
        <p className="privacy-caveat">Technical checks do not guarantee acceptance by a government, visa, passport or institutional portal. Some authorities prohibit editing or re-encoding original photographs.</p>
      </section>

      <section className="how-section" id="how-it-works"><div className="eyebrow">A BETTER WAY TO PREPARE</div><h2>Less guesswork. More certainty.</h2><div className="how-grid"><article><span>01</span><h3>Choose your limit</h3><p>Enter the maximum file size and output format your destination asks for.</p></article><article><span>02</span><h3>Prepare in one step</h3><p>MIZELO works through your images and measures each real output file.</p></article><article><span>03</span><h3>Review and export</h3><p>See the result, identify failed targets and download individual files or a ZIP.</p></article></div></section>
      <section className="privacy-section" id="privacy"><div className="privacy-symbol">⌑</div><div><div className="eyebrow">YOUR FILES STAY YOURS</div><h2>Private by design.</h2><p>Image decoding, encoding and ZIP creation happen on your device. The app does not need an account or a server-side image-processing service.</p><small>Privacy claim is subject to production network verification before launch.</small></div></section>
    </main>
  );
}
