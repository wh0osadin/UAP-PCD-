function hitungObjek(bin, w, h, minArea) {
  const label = new Int32Array(bin.length);
  const stack = new Int32Array(bin.length);
  const objek = [];

  for (let start = 0; start < bin.length; start++) {
    if (bin[start] === 0 || label[start] !== 0) continue;

    let top = 0, area = 0, sx = 0, sy = 0;
    const piksel = [];
    stack[top++] = start;
    label[start] = -1;

    while (top > 0) {
      const p = stack[--top];
      const x = p % w;
      const y = (p / w) | 0;
      piksel.push(p);
      area++;
      sx += x;
      sy += y;

      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || xx >= w || yy < 0 || yy >= h) continue;
          const q = yy * w + xx;
          if (bin[q] === 1 && label[q] === 0) {
            label[q] = -1;
            stack[top++] = q;
          }
        }
      }
    }

    if (area >= minArea) {
      const id = objek.length + 1;
      for (const p of piksel) label[p] = id;
      objek.push({ id, area, cx: sx / area, cy: sy / area });
    }
  }

  for (let i = 0; i < label.length; i++) {
    if (label[i] < 0) label[i] = 0;
  }

  return { label, objek };
}