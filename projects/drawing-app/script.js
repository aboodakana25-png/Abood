const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
ctx.lineCap = 'round'; ctx.lineJoin = 'round';
let drawing = false, erasing = false;
function pos(e) {
  const rect = canvas.getBoundingClientRect();
  const point = e.touches ? e.touches[0] : e;
  return {
    x: (point.clientX - rect.left) * canvas.width / rect.width,
    y: (point.clientY - rect.top) * canvas.height / rect.height
  };
}
function start(e) {
  drawing = true;
  const p = pos(e);
  ctx.beginPath(); ctx.moveTo(p.x, p.y);
  draw(e);
}
function draw(e) {
  if (!drawing) return;
  e.preventDefault();
  const p = pos(e);
  ctx.strokeStyle = erasing ? '#ffffff' : document.getElementById('color').value;
  ctx.lineWidth = document.getElementById('size').value;
  ctx.lineTo(p.x, p.y); ctx.stroke();
}
canvas.addEventListener('mousedown', start);
canvas.addEventListener('mousemove', draw);
window.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('touchstart', start, { passive: false });
canvas.addEventListener('touchmove', draw, { passive: false });
canvas.addEventListener('touchend', () => drawing = false);
document.getElementById('eraser').onclick = e => {
  erasing = !erasing;
  e.target.textContent = erasing ? 'قلم' : 'ممحاة';
};
document.getElementById('clear').onclick = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
document.getElementById('save').onclick = () => {
  const a = document.createElement('a');
  a.download = 'رسمة-عبود.png';
  a.href = canvas.toDataURL('image/png');
  a.click();
};
