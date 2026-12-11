function medianFilter(gray, w, h) {
  const out = new Uint8Array(gray.length);
  const win = new Array(9);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let k = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const yy = Math.min(h - 1, Math.max(0, y + dy));
          const xx = Math.min(w - 1, Math.max(0, x + dx));
          win[k++] = gray[yy * w + xx];
        }
      }
      win.sort((a, b) => a - b);
      out[y * w + x] = win[4];
    }
  }
  return out;
}