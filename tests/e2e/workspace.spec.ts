import { test, expect } from "@playwright/test";

const tinyPng = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p6sAAAAASUVORK5CYII=",
  "base64",
);

test("prepares a real image and offers individual and ZIP downloads", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles({
    name: "tiny.png",
    mimeType: "image/png",
    buffer: tinyPng,
  });

  await expect(page.getByText("tiny.png", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /Prepare images/ }).click();
  await expect(page.getByText("Prepared", { exact: true })).toBeVisible({ timeout: 30_000 });

  const individualDownload = page.waitForEvent("download");
  await page.getByRole("button", { name: /Download ↓/ }).click();
  const file = await individualDownload;
  expect(file.suggestedFilename()).toBe("tiny-mizelo.jpg");

  const zipDownload = page.waitForEvent("download");
  await page.getByRole("button", { name: /Download all/ }).click();
  const zip = await zipDownload;
  expect(zip.suggestedFilename()).toBe("mizelo-prepared-images.zip");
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
