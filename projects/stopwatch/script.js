let startAt = 0, elapsed = 0, timer = null, lapCount = 0;
const timeEl = document.getElementById('time');
const toggleBtn = document.getElementById('toggle');

function format(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  const cs = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
  return m + ':' + s + '.' + cs;
}
function show() { timeEl.textContent = format(elapsed + (timer ? Date.now() - startAt : 0)); }

toggleBtn.onclick = () => {
  if (timer) {
    elapsed += Date.now() - startAt;
    clearInterval(timer); timer = null;
    toggleBtn.textContent = 'كمّل';
  } else {
    startAt = Date.now();
    timer = setInterval(show, 31);
    toggleBtn.textContent = 'إيقاف';
  }
  show();
};
document.getElementById('lap').onclick = () => {
  if (!timer && !elapsed) return;
  lapCount++;
  const div = document.createElement('div');
  div.textContent = 'لفة ' + lapCount + ': ' + timeEl.textContent;
  document.getElementById('laps').prepend(div);
};
document.getElementById('reset').onclick = () => {
  clearInterval(timer); timer = null;
  elapsed = 0; lapCount = 0;
  toggleBtn.textContent = 'ابدأ';
  document.getElementById('laps').innerHTML = '';
  show();
};
show();
