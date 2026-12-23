type RequestMessage = {
  id: string;
  file: File;
  outputType: "image/jpeg" | "image/png" | "image/webp";
  targetBytes: number | null;
  quality: number;
};
type ResponseMessage = { id: string; ok: boolean; blob?: Blob; width?: number; height?: number; error?: string };

self.onmessage = async (event: MessageEvent<RequestMessage>) => {
  const { id, file, outputType, targetBytes, quality } = event.data;
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext("2d", { alpha: outputType !== "image/jpeg" });
    if (!context) throw new Error("Your browser could not initialize the image processor.");

    if (outputType === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(bitmap, 0, 0);

    const encode = (q: number) => canvas.convertToBlob({ type: outputType, quality: q });
    let result: Blob;
    if (outputType === "image/png") {
      result = await encode(1);
      if (targetBytes !== null && result.size > targetBytes) {
        throw new Error("This PNG cannot meet the selected limit with lossless encoding at the current dimensions. Choose JPEG/WebP or reduce dimensions explicitly.");
      }
    } else if (targetBytes === null) {
      result = await encode(quality);
    } else {
      // Use a descending quality sweep instead of assuming output size is perfectly monotonic.
      // The first candidate that fits is the highest tested quality under the ceiling.
      const candidates = [0.95, 0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.5, 0.45, 0.4, 0.35, 0.3, 0.25, 0.2];
      let best: Blob | undefined;
      for (const candidate of candidates) {
        const blob = await encode(candidate);
        if (blob.size <= targetBytes && (!best || blob.size > best.size)) best = blob;
      }
      if (!best) throw new Error("The requested limit could not be reached without changing dimensions. Try a larger limit or explicitly resize the image in a future version.");
      result = best;
    }

    if (result.type !== outputType) throw new Error("The browser returned an unexpected image format.");
    const response: ResponseMessage = { id, ok: true, blob: result, width: bitmap.width, height: bitmap.height };
    self.postMessage(response);
  } catch (error) {
    const response: ResponseMessage = { id, ok: false, error: error instanceof Error ? error.message : "Image processing failed." };
    self.postMessage(response);
  } finally {
    bitmap?.close();
  }
};
