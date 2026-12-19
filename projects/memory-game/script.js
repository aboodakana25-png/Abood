const EMOJIS = ['🍎','🚗','⚽','🎸','🐱','🌙','🍕','🚀'];
let deck = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);
let first = null, lock = false, moves = 0, pairs = 0;
const board = document.getElementById('board');
deck.forEach(emoji => {
  const card = document.createElement('button');
  card.className = 'card'; card.textContent = '؟'; card.dataset.emoji = emoji;
  card.onclick = () => {
    if (lock || card.classList.contains('open')) return;
    card.classList.add('open'); card.textContent = emoji;
    if (!first) { first = card; return; }
    moves++; document.getElementById('moves').textContent = moves;
    if (first.dataset.emoji === emoji) {
      first.classList.add('done'); card.classList.add('done');
      pairs++; document.getElementById('pairs').textContent = pairs;
      first = null;
      if (pairs === EMOJIS.length)
        document.getElementById('result').textContent = 'برافو! خلصتها بـ' + moves + ' محاولة 🎉';
    } else {
      lock = true;
      const a = first; first = null;
      setTimeout(() => {
        a.classList.remove('open'); a.textContent = '؟';
        card.classList.remove('open'); card.textContent = '؟';
        lock = false;
      }, 750);
    }
  };
  board.appendChild(card);
});
