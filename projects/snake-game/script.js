const canvas = document.getElementById('board');
  const ctx = canvas.getContext('2d');
  const CELL = 20, SIZE = canvas.width / CELL;
  let snake, dir, nextDir, food, score, timer;
  let best = Number(localStorage.getItem('snake-best') || 0);
  document.getElementById('best').textContent = best;

  function placeFood() {
    do {
      food = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) };
    } while (snake.some(s => s.x === food.x && s.y === food.y));
  }
  function start() {
    snake = [{x:10,y:10},{x:9,y:10},{x:8,y:10}];
    dir = nextDir = {x:1,y:0};
    score = 0;
    document.getElementById('score').textContent = 0;
    placeFood();
    clearInterval(timer);
    timer = setInterval(step, 140);
    draw();
  }
  function step() {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE ||
        snake.some(s => s.x === head.x && s.y === head.y)) {
      clearInterval(timer);
      if (score > best) { best = score; localStorage.setItem('snake-best', best); }
      document.getElementById('best').textContent = best;
      alert('انتهت اللعبة! نقاطك: ' + score);
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      document.getElementById('score').textContent = score;
      placeFood();
    } else {
      snake.pop();
    }
    draw();
  }
  function draw() {
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = '17px serif';
    ctx.fillText('🍎', food.x * CELL + 1, food.y * CELL + 16);
    snake.forEach((s, i) => {
      ctx.fillStyle = i === 0 ? '#4ade80' : '#22c55e';
      ctx.beginPath();
      ctx.roundRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2, 5);
      ctx.fill();
    });
  }
  const dirs = { up:{x:0,y:-1}, down:{x:0,y:1}, left:{x:-1,y:0}, right:{x:1,y:0} };
  function turn(name) {
    const d = dirs[name];
    if (d && (d.x !== -dir.x || d.y !== -dir.y)) nextDir = d;
  }
  document.addEventListener('keydown', e => {
    const map = { ArrowUp:'up', ArrowDown:'down', ArrowLeft:'left', ArrowRight:'right' };
    if (map[e.key]) { e.preventDefault(); turn(map[e.key]); }
  });
  document.querySelectorAll('.controls button').forEach(b => {
    b.onclick = () => turn(b.dataset.dir);
  });
  document.getElementById('restart').onclick = start;
  start();
