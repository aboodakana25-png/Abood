const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board = Array(9).fill(''), over = false;
const boardEl = document.getElementById('board'), result = document.getElementById('result');
const cells = board.map((_, i) => {
  const cell = document.createElement('button');
  cell.className = 'cell';
  cell.onclick = () => {
    if (over || board[i]) return;
    place(i, '❌');
    if (!checkEnd()) setTimeout(computerMove, 450);
  };
  boardEl.appendChild(cell);
  return cell;
});
function place(i, mark) { board[i] = mark; cells[i].textContent = mark; }
function winner() {
  for (const line of LINES) {
    const [a,b,c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return { mark: board[a], line };
  }
  return null;
}
function checkEnd() {
  const w = winner();
  if (w) {
    over = true;
    w.line.forEach(i => cells[i].classList.add('win'));
    result.textContent = w.mark === '❌' ? 'فزت! برافو عليك 🏆' : 'الكمبيوتر فاز، جرّب مرة ثانية 🤖';
    return true;
  }
  if (board.every(Boolean)) { over = true; result.textContent = 'تعادل! 🤝'; return true; }
  return false;
}
function bestMove(mark) {
  for (const [a,b,c] of LINES) {
    const trio = [a,b,c].map(i => board[i]);
    if (trio.filter(v => v === mark).length === 2 && trio.includes(''))
      return [a,b,c][trio.indexOf('')];
  }
  return -1;
}
function computerMove() {
  if (over) return;
  let move = bestMove('⭕');
  if (move < 0) move = bestMove('❌');
  if (move < 0 && !board[4]) move = 4;
  if (move < 0) {
    const free = board.map((v,i) => v ? -1 : i).filter(i => i >= 0);
    move = free[Math.floor(Math.random() * free.length)];
  }
  place(move, '⭕');
  if (!checkEnd()) result.textContent = 'دورك';
}
