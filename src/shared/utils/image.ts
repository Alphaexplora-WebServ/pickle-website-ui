/** Shrinks a photo in the browser before upload: WebP, 1600 px at most, about 300 KB. */
export const compressImage = async (file: File): Promise<Blob> => {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('That file is not a photo this browser can read. Use a JPG or PNG.');
  });
  let size = Math.min(1600, Math.max(bitmap.width, bitmap.height));
  let quality = 0.82;
  for (;;) {
    const scale = size / Math.max(bitmap.width, bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    // Browsers that cannot write WebP return PNG, so fall back to JPEG.
    let blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/webp', quality));
    if (blob?.type !== 'image/webp') blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', quality));
    if (!blob) throw new Error('Could not process that photo.');
    if (blob.size <= 300 * 1024 || size <= 600) return blob;
    size = Math.round(size * 0.85);
    quality = Math.max(0.6, quality - 0.06);
  }
};
