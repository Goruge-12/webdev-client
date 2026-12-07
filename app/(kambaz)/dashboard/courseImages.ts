export function resolveCourseImage(image: string) {
  if (image.startsWith("/api/course-images/")) {
    return (
      process.env.NEXT_PUBLIC_HTTP_SERVER ||
      "http://localhost:4000"
    ).replace(/\/$/, "") + image;
  }

  return image;
}

export async function compressCourseImage(
  file: File
): Promise<string> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Please select a JPG, PNG, or WebP image.");
  }

  if (file.size > 20 * 1024 * 1024) {
    throw new Error("Please select an image smaller than 20 MB.");
  }

  const bitmap = await createImageBitmap(file);

  try {
    const scale = Math.min(
      1,
      1000 / Math.max(bitmap.width, bitmap.height)
    );

    const canvas = document.createElement("canvas");

    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to process image.");
    }

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    for (let quality = 0.9; quality >= 0.2; quality -= 0.1) {
      const data = canvas.toDataURL("image/jpeg", quality);

      if (data.split(",")[1].length * 0.75 <= 500 * 1024) {
        return data;
      }
    }

    throw new Error("Unable to compress image below 500 KB.");
  } finally {
    bitmap.close();
  }
}
