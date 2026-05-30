// Strip light checker / white background from a sprite JPEG.
//
// Two-pass approach so we don't erode the sprite itself when JPEG outline
// artifacts leak through:
//   1. Mark every pixel that looks like background (light + low saturation).
//   2. Flood-fill ONLY background pixels starting from the image border,
//      but never enter the protected central region (a circle covering the
//      middle of the image). Anything reached gets alpha 0. The sprite stays.
export async function stripBackground(
  src,
  { threshold = 200, protectFrac = 0.55 } = {}
) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = src;
  await img.decode();

  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);

  const w = canvas.width;
  const h = canvas.height;
  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;

  const isBg = (idx) => {
    const r = px[idx];
    const g = px[idx + 1];
    const b = px[idx + 2];
    return (
      r > threshold &&
      g > threshold &&
      b > threshold &&
      Math.abs(r - g) < 30 &&
      Math.abs(g - b) < 30
    );
  };

  const cx = w / 2;
  const cy = h / 2;
  const protectR2 = (Math.min(w, h) * protectFrac * 0.5) ** 2;
  const protected_ = (x, y) => {
    const dx = x - cx;
    const dy = y - cy;
    return dx * dx + dy * dy < protectR2;
  };

  const visited = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) {
    stack.push(x, 0);
    stack.push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    stack.push(0, y);
    stack.push(w - 1, y);
  }

  while (stack.length) {
    const y = stack.pop();
    const x = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    if (protected_(x, y)) continue;
    const pos = y * w + x;
    if (visited[pos]) continue;
    visited[pos] = 1;
    const idx = pos * 4;
    if (!isBg(idx)) continue;
    px[idx + 3] = 0;
    stack.push(x + 1, y);
    stack.push(x - 1, y);
    stack.push(x, y + 1);
    stack.push(x, y - 1);
  }

  ctx.putImageData(data, 0, 0);
  return canvas.toDataURL('image/png');
}
