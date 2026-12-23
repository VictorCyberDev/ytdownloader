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

test("does not send image contents to a network endpoint", async ({ page }, testInfo) => {
  const nonReadRequests: string[] = [];
  const filenameRequests: string[] = [];
  page.on("request", (request) => {
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method())) {
      nonReadRequests.push(request.method() + " " + request.url());
    }
    if (request.url().includes("tiny.png")) filenameRequests.push(request.url());
    const body = request.postDataBuffer();
    if (body?.includes(Buffer.from("tiny.png"))) filenameRequests.push("request body contains filename");
  });

  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "tiny.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });

  expect(nonReadRequests).toEqual([]);
  expect(filenameRequests).toEqual([]);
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
