type CloudinaryOptions = {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "limit";
  quality?: "auto" | number;
  format?: "auto" | "webp" | "avif" | "jpg" | "png";
};

export function getCloudinaryUrl(publicId: string, options: CloudinaryOptions = {}) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  if (!cloudName) {
    throw new Error("Missing NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME.");
  }

  const transforms = [
    options.width ? `w_${options.width}` : null,
    options.height ? `h_${options.height}` : null,
    options.crop ? `c_${options.crop}` : null,
    `q_${options.quality ?? "auto"}`,
    `f_${options.format ?? "auto"}`,
  ].filter(Boolean);

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transforms.join(",")}/${publicId}`;
}
