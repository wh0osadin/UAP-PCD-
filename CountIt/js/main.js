const MAX_LEBAR = 600;
const $ = (id) => document.getElementById(id);
const cAsli = $('canvasAsli'), ctxAsli = cAsli.getContext('2d');
const cHasil = $('canvasHasil'), ctxHasil = cHasil.getContext('2d');
const cHist = $('canvasHist');
let dataAsli = null;

$('inputGambar').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    const skala = Math.min(1, MAX_LEBAR / img.width);
    const w = Math.round(img.width * skala), h = Math.round(img.height * skala);
    cAsli.width = cHasil.width = w;
    cAsli.height = cHasil.height = h;
    ctxAsli.drawImage(img, 0, 0, w, h);
    dataAsli = ctxAsli.getImageData(0, 0, w, h);
  };
  img.src = URL.createObjectURL(file);
});