const MAX_LEBAR = 600;
const $ = (id) => document.getElementById(id);

const cAsli = $('canvasAsli'), ctxAsli = cAsli.getContext('2d');
const cHasil = $('canvasHasil'), ctxHasil = cHasil.getContext('2d');
const cHist = $('canvasHist');

let dataAsli = null;

const PALET = [
  [232, 163, 23],
  [64, 196, 170],
  [236, 98, 98],
  [110, 160, 240],
  [190, 120, 230],
  [140, 210, 90],
  [250, 140, 190],
  [240, 200, 100]
];

$('inputGambar').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const img = new Image();
  img.onload = () => {
    const skala = Math.min(1, MAX_LEBAR / img.width);
    const w = Math.round(img.width * skala);
    const h = Math.round(img.height * skala);

    cAsli.width = cHasil.width = w;
    cAsli.height = cHasil.height = h;
    ctxAsli.drawImage(img, 0, 0, w, h);
    dataAsli = ctxAsli.getImageData(0, 0, w, h);
    jalankan();
  };
  img.src = URL.createObjectURL(file);
});

function jalankan() {
  if (!dataAsli) return;

  const w = dataAsli.width, h = dataAsli.height;
  let gray = toGray(dataAsli);

  if ($('useMedian').checked) {
    gray = medianFilter(gray, w, h);
  }

  const hist = hitungHistogram(gray);
  let T;
  if ($('metode').value === 'otsu') {
    T = otsu(hist, w * h);
    $('sliderT').value = T;
    $('sliderT').disabled = true;
  } else {
    T = parseInt($('sliderT').value, 10);
    $('sliderT').disabled = false;
  }

  $('outT').textContent = T;
  $('outMin').textContent = $('sliderMin').value;

  let bin = binerkan(gray, T, $('polaritas').value === 'terang');
  const ukuran = parseInt($('seUkuran').value, 10);
  const bentuk = $('seBentuk').value;
  const se = buatSE(ukuran, bentuk);

  if ($('useOpening').checked) bin = opening(bin, w, h, se);
  if ($('useClosing').checked) bin = closing(bin, w, h, se);

  const hasil = hitungObjek(bin, w, h, parseInt($('sliderMin').value, 10));
  gambarHasil(hasil, w, h);
  gambarHistogram(cHist, hist, T);

  const n = hasil.objek.length;
  const luas = n ? Math.round(hasil.objek.reduce((a, o) => a + o.area, 0) / n) : 0;
  $('jumlah').textContent = n;

  const baris = [
    'Metode       : ' + ($('metode').value === 'otsu' ? 'Otsu' : 'Global'),
    'Nilai T      : ' + T,
    'Ukuran citra : ' + w + ' x ' + h,
    'Jumlah objek : ' + n,
    'Luas rata2   : ' + luas + ' px',
    'Structuring element (' + bentuk + ' ' + ukuran + 'x' + ukuran + '):',
    teksSE(ukuran, bentuk)
  ];
  $('infoTeknis').textContent = baris.join('\n');
}

function gambarHasil(hasil, w, h) {
  const out = ctxHasil.createImageData(w, h);
  for (let p = 0; p < hasil.label.length; p++) {
    const i = p * 4;
    const l = hasil.label[p];
    const c = l === 0 ? [18, 48, 58] : PALET[l % PALET.length];
    out.data[i] = c[0];
    out.data[i + 1] = c[1];
    out.data[i + 2] = c[2];
    out.data[i + 3] = 255;
  }
  ctxHasil.putImageData(out, 0, 0);

  ctxHasil.font = 'bold 14px sans-serif';
  ctxHasil.textAlign = 'center';
  ctxHasil.textBaseline = 'middle';
  ctxHasil.lineWidth = 3;

  for (const o of hasil.objek) {
    ctxHasil.strokeStyle = '#12303a';
    ctxHasil.strokeText(o.id, o.cx, o.cy);
    ctxHasil.fillStyle = '#fff';
    ctxHasil.fillText(o.id, o.cx, o.cy);
  }
}

document.querySelectorAll('.ctl').forEach((el) => {
  el.addEventListener('input', jalankan);
});

$('btnReset').addEventListener('click', () => {
  $('polaritas').value = 'gelap';
  $('useMedian').checked = true;
  $('metode').value = 'otsu';
  $('sliderT').value = 128;
  $('sliderT').disabled = true;
  $('outT').textContent = 128;
  $('seUkuran').value = '3';
  $('seBentuk').value = 'persegi';
  $('useOpening').checked = true;
  $('useClosing').checked = false;
  $('sliderMin').value = 30;
  $('outMin').textContent = 30;
  $('jumlah').textContent = '-';

  if (dataAsli) {
    ctxHasil.putImageData(dataAsli, 0, 0);
    $('infoTeknis').textContent = 'Parameter dikembalikan ke awal. Ubah kontrol untuk memproses ulang.';
    gambarHistogram(cHist, hitungHistogram(toGray(dataAsli)), null);
  }
});