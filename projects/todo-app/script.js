let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
  let filter = 'all';
  const list = document.getElementById('list');
  const count = document.getElementById('count');

  function save() { localStorage.setItem('tasks', JSON.stringify(tasks)); }
  function render() {
    const shown = tasks.filter(t => filter === 'all' || (filter === 'done') === t.done);
    list.innerHTML = shown.length ? '' : '<div class="empty">لا توجد مهام هنا</div>';
    shown.forEach(task => {
      const li = document.createElement('li');
      if (task.done) li.className = 'done';
      const check = document.createElement('button');
      check.textContent = task.done ? '☑️' : '⬜';
      check.onclick = () => { task.done = !task.done; save(); render(); };
      const span = document.createElement('span');
      span.textContent = task.text;
      const del = document.createElement('button');
      del.textContent = '🗑️';
      del.onclick = () => { tasks = tasks.filter(t => t !== task); save(); render(); };
      li.append(check, span, del);
      list.appendChild(li);
    });
    const left = tasks.filter(t => !t.done).length;
    count.textContent = tasks.length ? `المتبقي: ${left} من ${tasks.length}` : '';
  }
  document.getElementById('form').onsubmit = e => {
    e.preventDefault();
    const input = document.getElementById('input');
    const text = input.value.trim();
    if (!text) return;
    tasks.unshift({ text, done:false });
    input.value = '';
    save(); render();
  };
  document.querySelectorAll('.filters button').forEach(b => {
    b.onclick = () => {
      document.querySelectorAll('.filters button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      filter = b.dataset.filter;
      render();
    };
  });
  render();
