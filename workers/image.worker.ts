type RequestMessage = {
  id: string;
  file: File;
  outputType: "image/jpeg" | "image/png" | "image/webp";
  targetBytes: number | null;
  quality: number;
  jpegBackground: string;
  maxWidth: number | null;
  maxHeight: number | null;
  cropRatio: number | null;
};
type ResponseMessage = { id: string; ok: boolean; blob?: Blob; width?: number; height?: number; error?: string };

self.onmessage = async (event: MessageEvent<RequestMessage>) => {
  const { id, file, outputType, targetBytes, quality, jpegBackground, maxWidth, maxHeight, cropRatio } = event.data;
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    if (bitmap.width * bitmap.height > 40_000_000 || bitmap.width > 12_000 || bitmap.height > 12_000) {
      throw new Error("This image is too large to process safely in the current release. Try a smaller image.");
    }
    let sourceX = 0;
    let sourceY = 0;
    let sourceWidth = bitmap.width;
    let sourceHeight = bitmap.height;
    if (cropRatio && Number.isFinite(cropRatio) && cropRatio > 0) {
      const sourceRatio = bitmap.width / bitmap.height;
      if (sourceRatio > cropRatio) {
        sourceWidth = Math.max(1, Math.round(bitmap.height * cropRatio));
        sourceX = Math.floor((bitmap.width - sourceWidth) / 2);
      } else if (sourceRatio < cropRatio) {
        sourceHeight = Math.max(1, Math.round(bitmap.width / cropRatio));
        sourceY = Math.floor((bitmap.height - sourceHeight) / 2);
      }
    }
    const requestedWidth = maxWidth && maxWidth > 0 ? maxWidth : sourceWidth;
    const requestedHeight = maxHeight && maxHeight > 0 ? maxHeight : sourceHeight;
    const scale = Math.min(1, requestedWidth / sourceWidth, requestedHeight / sourceHeight);
    const outputWidth = Math.max(1, Math.round(sourceWidth * scale));
    const outputHeight = Math.max(1, Math.round(sourceHeight * scale));
    const canvas = new OffscreenCanvas(outputWidth, outputHeight);
    const context = canvas.getContext("2d", { alpha: outputType !== "image/jpeg" });
    if (!context) throw new Error("Your browser could not initialize the image processor.");

    if (outputType === "image/jpeg") {
      context.fillStyle = jpegBackground;
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(bitmap, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, outputWidth, outputHeight);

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
      let best: Blob | undefined;
      const preferredQuality = Math.min(0.95, Math.max(0.2, quality));
      for (let candidate = preferredQuality; candidate >= 0.15; candidate -= 0.025) {
        const blob = await encode(candidate);
        if (blob.size <= targetBytes) {
          best = blob;
          break;
        }
      }
      if (!best) throw new Error("The requested limit could not be reached without changing dimensions. Try a larger limit or explicitly resize the image in a future version.");
      result = best;
    }

    if (result.type !== outputType) throw new Error("The browser returned an unexpected image format.");
    const response: ResponseMessage = { id, ok: true, blob: result, width: outputWidth, height: outputHeight };
    self.postMessage(response);
  } catch (error) {
    const response: ResponseMessage = { id, ok: false, error: error instanceof Error ? error.message : "Image processing failed." };
    self.postMessage(response);
  } finally {
    bitmap?.close();
  }
};
