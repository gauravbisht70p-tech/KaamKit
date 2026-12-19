export function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ img, width: img.naturalWidth, height: img.naturalHeight, url });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Could not load image "${file.name}". Please ensure it is a valid image file.`));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to generate image output.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export function extensionForMime(mimeType) {
  if (mimeType === 'image/jpeg') return 'jpg';
  if (mimeType === 'image/webp') return 'webp';
  return 'png';
}

export async function resizeImageFile(
  file,
  { width, height, outputFormat = 'original', quality = 0.9 }
) {
  const { img, url } = await loadImageFromFile(file);
  try {
    const targetW = Math.max(1, Math.round(width));
    const targetH = Math.max(1, Math.round(height));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');

    const mimeType =
      outputFormat === 'original'
        ? file.type === 'image/png' || file.type === 'image/webp'
          ? file.type
          : 'image/jpeg'
        : outputFormat;

    if (mimeType === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await canvasToBlob(canvas, mimeType, mimeType === 'image/png' ? undefined : quality);
    const previewUrl = URL.createObjectURL(blob);

    return {
      blob,
      previewUrl,
      width: targetW,
      height: targetH,
      mimeType,
      ext: extensionForMime(mimeType),
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function convertImageFile(
  file,
  targetMime,
  { quality = 0.92, backgroundColor = '#FFFFFF' } = {}
) {
  const { img, width, height, url } = await loadImageFromFile(file);
  try {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (targetMime === 'image/jpeg') {
      ctx.fillStyle = backgroundColor || '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(img, 0, 0, width, height);

    const blob = await canvasToBlob(canvas, targetMime, targetMime === 'image/png' ? undefined : quality);
    const previewUrl = URL.createObjectURL(blob);

    return {
      blob,
      previewUrl,
      width,
      height,
      mimeType: targetMime,
      ext: extensionForMime(targetMime),
      originalSize: file.size,
      newSize: blob.size,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function compressImageFile(
  file,
  { quality = 0.72, outputFormat = 'image/jpeg', maxWidth = 0 } = {}
) {
  const { img, width, height, url } = await loadImageFromFile(file);
  try {
    let targetW = width;
    let targetH = height;

    if (maxWidth > 0 && width > maxWidth) {
      const ratio = maxWidth / width;
      targetW = Math.round(maxWidth);
      targetH = Math.max(1, Math.round(height * ratio));
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');

    const mimeType =
      outputFormat === 'original'
        ? file.type === 'image/webp'
          ? 'image/webp'
          : file.type === 'image/png'
          ? 'image/png'
          : 'image/jpeg'
        : outputFormat;

    if (mimeType === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await canvasToBlob(canvas, mimeType, mimeType === 'image/png' ? undefined : quality);
    const previewUrl = URL.createObjectURL(blob);

    return {
      blob,
      previewUrl,
      originalWidth: width,
      originalHeight: height,
      width: targetW,
      height: targetH,
      mimeType,
      ext: extensionForMime(mimeType),
      originalSize: file.size,
      newSize: blob.size,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}
