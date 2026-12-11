function hitungHistogram(gray) {
  const hist = new Array(256).fill(0);
  for (let i = 0; i < gray.length; i++) {
    hist[gray[i]]++;
  }
  return hist;
}

function gambarHistogram(canvas, hist, T) {
  const ctx = canvas.getContext('2d');
  const H = canvas.height;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, H);

  const maxF = Math.max(...hist) || 1;
  ctx.fillStyle = '#12303a';
  for (let i = 0; i < 256; i++) {
    const h = Math.round((hist[i] / maxF) * H);
    ctx.fillRect(i, H - h, 1, h);
  }

  if (T !== null) {
    ctx.fillStyle = '#e8a317';
    ctx.fillRect(T, 0, 2, H);
  }
}