const bytesToBase64 = (byteArray) => {
  const bytes = byteArray instanceof Uint8Array ? byteArray : new Uint8Array(byteArray);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
};

const detectMimeType = (bytes, fallback) => {
  if (fallback && typeof fallback === "string") return fallback;
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return "image/png";
  }
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    return "image/jpeg";
  }
  if (bytes.length >= 4 && bytes[0] === 0x52 && bytes[1] === 0x49) {
    return "image/webp";
  }
  if (bytes.length >= 4 && bytes[0] === 0x3c) {
    return "image/svg+xml";
  }
  return "image/png";
};

const getImageSrc = (image) => {
  if (!image) return "/images/doctor.png";

  if (typeof image === "string") {
    if (image.startsWith("data:") || image.startsWith("http") || image.startsWith("/")) {
      return image;
    }
    return `data:image/png;base64,${image}`;
  }

  // Handle Mongoose Buffer JSON ({ type: "Buffer", data: [...] }) or { data: { data: [...] }, contentType }
  const rawBytes = Array.isArray(image)
    ? image
    : Array.isArray(image.data)
      ? image.data
      : Array.isArray(image.data?.data)
        ? image.data.data
        : null;

  if (rawBytes && rawBytes.length > 0) {
    const bytes = new Uint8Array(rawBytes);
    const mime = detectMimeType(bytes, image.contentType);
    return `data:${mime};base64,${bytesToBase64(bytes)}`;
  }

  return "/images/doctor.png";
};

export default getImageSrc;
