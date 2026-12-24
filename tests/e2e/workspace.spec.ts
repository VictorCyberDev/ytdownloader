import { test, expect } from "@playwright/test";

import { deflateSync } from "node:zlib";
import { unzipSync } from "fflate";

function crc32(data: Buffer) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc & 1) ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer) {
  const name = Buffer.from(type);
  const body = Buffer.concat([name, data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
}

function makeTinyPng() {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(2, 0);
  header.writeUInt32BE(2, 4);
  header[8] = 8;
  header[9] = 6;
  const pixels = Buffer.from([
    0, 255, 0, 0, 255, 0, 255, 0, 255,
    0, 0, 0, 255, 255, 255, 255, 255, 255,
  ]);
  return Buffer.concat([
    signature,
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(pixels)),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}

const tinyPng = makeTinyPng();

function makeTransparentPng() {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(2, 0);
  header.writeUInt32BE(2, 4);
  header[8] = 8;
  header[9] = 6;
  const pixels = Buffer.from([
    0, 255, 0, 0, 0, 0, 255, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0,
  ]);
  return Buffer.concat([
    signature,
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(pixels)),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
}


test("prepares a real image and offers individual and ZIP downloads", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles([
    { name: "tiny.png", mimeType: "image/png", buffer: tinyPng },
    { name: "tiny.png", mimeType: "image/png", buffer: tinyPng },
  ]);

  await expect(page.getByText("tiny.png", { exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toHaveCount(2, { timeout: 30_000 });
  await expect(page.locator(".output-thumb img")).toHaveCount(2);

  const individualDownload = page.waitForEvent("download");
  await page.getByRole("button", { name: /Download ↓/ }).first().click();
  const file = await individualDownload;
  expect(file.suggestedFilename()).toBe("tiny-mizelo.jpg");

  const zipDownload = page.waitForEvent("download");
  await page.getByRole("button", { name: /Download all/ }).click();
  const zip = await zipDownload;
  expect(zip.suggestedFilename()).toBe("mizelo-prepared-images.zip");
  const zipStream = await zip.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of zipStream) chunks.push(Buffer.from(chunk));
  const archive = unzipSync(Buffer.concat(chunks));
  expect(Object.keys(archive).sort()).toEqual(["tiny-mizelo-2.jpg", "tiny-mizelo.jpg"]);
  expect(archive["tiny-mizelo.jpg"].length).toBeGreaterThan(0);
  expect(archive["tiny-mizelo-2.jpg"].length).toBeGreaterThan(0);
});

test("does not transmit image bytes, filename, or metadata during local processing", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  const outbound: Array<{ url: string; method: string; body: Buffer | null; resourceType: string }> = [];
  const websocketUrls: string[] = [];
  page.on("request", (request) => {
    outbound.push({
      url: request.url(),
      method: request.method(),
      body: request.postDataBuffer(),
      resourceType: request.resourceType(),
    });
  });
  page.on("websocket", (socket) => websocketUrls.push(socket.url()));

  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "private-local-fixture-unique.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });

  const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  for (const request of outbound) {
    expect(request.url).not.toContain("private-local-fixture-unique.png");
    expect(request.url).not.toContain(pngSignature.toString("base64"));
    if (request.body) {
      expect(request.body.includes(pngSignature)).toBe(false);
      expect(request.body.includes(tinyPng)).toBe(false);
      expect(request.body.includes(Buffer.from("private-local-fixture-unique.png"))).toBe(false);
    }
  }
  expect(websocketUrls).toEqual([]);
  expect(outbound.filter((request) => request.method !== "GET" && request.method !== "HEAD" && request.method !== "OPTIONS")).toEqual([]);
});

test("keeps the workspace within a mobile viewport", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium");
  await page.goto("/");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});


test("uses the user-selected background when converting transparent PNG to JPEG", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.locator("#jpeg-background").evaluate((element) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    if (!setter) throw new Error("Color input value setter unavailable");
    setter.call(input, "#ff0000");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await expect(page.locator("#jpeg-background")).toHaveValue("#ff0000");
  await page.locator('input[type="file"]').setInputFiles({
    name: "transparent.png",
    mimeType: "image/png",
    buffer: makeTransparentPng(),
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: /Download ↓/ }).click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk));
  const bytes = [...Buffer.concat(chunks)];
  const pixel = await page.evaluate(async (data) => {
    const blob = new Blob([new Uint8Array(data)], { type: "image/jpeg" });
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas context unavailable");
    context.drawImage(bitmap, 0, 0);
    bitmap.close();
    return Array.from(context.getImageData(0, 0, 1, 1).data);
  }, bytes);
  expect(pixel[0]).toBeGreaterThan(180);
  expect(pixel[1]).toBeLessThan(100);
  expect(pixel[2]).toBeLessThan(100);
});

test("revokes preview object URLs when a file is removed", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.addInitScript(() => {
    const trackedWindow = window as typeof window & { __revokedUrls: string[] };
    trackedWindow.__revokedUrls = [];
    const revoke = URL.revokeObjectURL.bind(URL);
    URL.revokeObjectURL = (url: string) => {
      trackedWindow.__revokedUrls.push(url);
      revoke(url);
    };
  });
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "tiny.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: "Remove tiny.png" }).click();
  const revoked = await page.evaluate(() => (window as typeof window & { __revokedUrls: string[] }).__revokedUrls);
  expect(revoked).toHaveLength(1);
});

test("keeps download object URLs alive until the browser has had time to consume them", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "download-lifecycle.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });

  await page.clock.install();
  await page.evaluate(() => {
    const state = window as typeof window & { __revokedDownloadUrls: string[] };
    state.__revokedDownloadUrls = [];
    const original = URL.revokeObjectURL.bind(URL);
    URL.revokeObjectURL = (url: string) => {
      state.__revokedDownloadUrls.push(url);
      original(url);
    };
  });

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: /Download ↓/ }).click();
  await downloadPromise;
  expect(await page.evaluate(() => (window as typeof window & { __revokedDownloadUrls: string[] }).__revokedDownloadUrls)).toEqual([]);

  await page.clock.fastForward(60_000);
  expect(await page.evaluate(() => (window as typeof window & { __revokedDownloadUrls: string[] }).__revokedDownloadUrls)).toHaveLength(1);
});


test("resizes within maximum dimensions without changing aspect ratio", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.getByLabel("Maximum width in pixels").fill("1");
  await page.getByLabel("Maximum height in pixels").fill("1");
  await page.locator('input[type="file"]').setInputFiles({
    name: "resize-check.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText("1 × 1", { exact: true })).toBeVisible();
});


test("releases original and prepared preview URLs when the queue is cleared", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.addInitScript(() => {
    const state = window as typeof window & { __revokedUrls: string[] };
    state.__revokedUrls = [];
    const original = URL.revokeObjectURL.bind(URL);
    URL.revokeObjectURL = (url: string) => {
      state.__revokedUrls.push(url);
      original(url);
    };
  });
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "clear-preview.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });
  await page.getByRole("button", { name: "Clear all" }).click();
  const revoked = await page.evaluate(() => (window as typeof window & { __revokedUrls: string[] }).__revokedUrls);
  expect(revoked).toHaveLength(2);
});


test("center-crops to a selected aspect ratio before exporting", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.getByLabel("Crop to aspect ratio").selectOption("1.7777777778");
  await page.locator('input[type="file"]').setInputFiles({
    name: "crop-check.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText("2 × 1", { exact: true })).toBeVisible();
});


test("checks prepared output against user-supplied technical requirements", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "requirements-check.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });
  await page.getByLabel("Validation maximum size in KB").fill("100");
  await page.getByLabel("Validation minimum width").fill("3");
  await page.getByLabel("Validation required format").selectOption("image/jpeg");
  await expect(page.getByText("File size: Passed")).toBeVisible();
  await expect(page.getByText("Minimum width: Needs attention")).toBeVisible();
  await expect(page.getByText("Format: Passed")).toBeVisible();
});

 
test("runs the real image-processing worker in every supported desktop browser", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile-chromium");
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "cross-browser.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });
  await expect(page.locator(".output-thumb img")).toHaveCount(1);
  await expect(page.getByText("2 × 2", { exact: true })).toBeVisible();
});


test("search-intent landing pages render unique headings and link to the preparation workspace", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile-chromium");
  const routes = [
    ["/image-compressor/", "Online Image Compressor"],
    ["/compress-image-to-20kb/", "Compress an Image to 20KB"],
    ["/compress-image-to-50kb/", "Compress an Image to 50KB"],
    ["/compress-image-to-100kb/", "Compress an Image to 100KB"],
    ["/compress-image-to-200kb/", "Compress an Image to 200KB"],
    ["/resize-image/", "Resize Images Online"],
    ["/image-format-converter/", "Image Format Converter"],
    ["/batch-image-compressor/", "Batch Image Compressor"],
  ];
  for (const [route, heading] of routes) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page.getByRole("link", { name: /Open the image workspace/ })).toHaveAttribute("href", "/#workspace");
  }
});


test("official requirements reference identifies primary sources and prohibited transformations", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === "mobile-chromium");
  await page.goto("/requirements/");
  await expect(page.getByRole("heading", { level: 1, name: "Official photo requirements" })).toBeVisible();
  await expect(page.getByText(/do not edit these passport photos with MIZELO/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /Read the official source/ })).toHaveCount(3);
  await expect(page.getByText(/original, unedited photo/i)).toBeVisible();
});


test("read-only photo checker inspects original file metadata without transforming it", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/requirements/");
  await page.getByLabel("Choose original photo").setInputFiles({ name: "original.png", mimeType: "image/png", buffer: tinyPng });
  await expect(page.getByText("Pixel width")).toBeVisible();
  await expect(page.getByText("Unedited original")).toBeVisible();
  await expect(page.getByText("Not assessed", { exact: true }).first()).toBeVisible();
});
