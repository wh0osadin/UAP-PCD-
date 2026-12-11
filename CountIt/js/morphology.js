function buatSE(ukuran, bentuk) {
  const r = (ukuran - 1) / 2;
  const offs = [];
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      if (bentuk === 'persegi' || dx === 0 || dy === 0) {
        offs.push([dx, dy]);
      }
    }
  }
  return offs;
}

function teksSE(ukuran, bentuk) {
  const r = (ukuran - 1) / 2;
  const baris = [];
  for (let dy = -r; dy <= r; dy++) {
    const row = [];
    for (let dx = -r; dx <= r; dx++) {
      row.push(bentuk === 'persegi' || dx === 0 || dy === 0 ? 1 : 0);
    }
    baris.push(row.join(' '));
  }
  return baris.join('\n');
}

function erosion(bin, w, h, se) {
  const out = new Uint8Array(bin.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let ok = 1;
      for (const [dx, dy] of se) {
        const xx = x + dx;
        const yy = y + dy;
        if (xx < 0 || xx >= w || yy < 0 || yy >= h || bin[yy * w + xx] === 0) {
          ok = 0;
          break;
        }
      }
      out[y * w + x] = ok;
    }
  }
  return out;
}

function dilation(bin, w, h, se) {
  const out = new Uint8Array(bin.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let hit = 0;
      for (const [dx, dy] of se) {
        const xx = x + dx;
        const yy = y + dy;
        if (xx >= 0 && xx < w && yy >= 0 && yy < h && bin[yy * w + xx] === 1) {
          hit = 1;
          break;
        }
      }
      out[y * w + x] = hit;
    }
  }
  return out;
}

const opening = (bin, w, h, se) => dilation(erosion(bin, w, h, se), w, h, se);
const closing = (bin, w, h, se) => erosion(dilation(bin, w, h, se), w, h, se);