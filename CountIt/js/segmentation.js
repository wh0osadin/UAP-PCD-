function otsu(hist, total) {
  let sumAll = 0;
  for (let i = 0; i < 256; i++) {
    sumAll += i * hist[i];
  }

  let w0 = 0, sum0 = 0, best = 0, T = 0;
  for (let t = 0; t < 256; t++) {
    w0 += hist[t];
    if (w0 === 0) continue;

    const w1 = total - w0;
    if (w1 === 0) break;

    sum0 += t * hist[t];
    const m0 = sum0 / w0;
    const m1 = (sumAll - sum0) / w1;
    const varB = w0 * w1 * (m0 - m1) * (m0 - m1);

    if (varB > best) {
      best = varB;
      T = t;
    }
  }
  return T;
}

function binerkan(gray, T, objekTerang) {
  const bin = new Uint8Array(gray.length);
  for (let i = 0; i < gray.length; i++) {
    bin[i] = objekTerang ? (gray[i] > T ? 1 : 0) : (gray[i] <= T ? 1 : 0);
  }
  return bin;
}