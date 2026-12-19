let items = JSON.parse(localStorage.getItem('expenses') || '[]');
function render() {
  const list = document.getElementById('list');
  list.innerHTML = items.length ? '' : '<li class="empty">لسا ما في مصاريف مسجلة</li>';
  let total = 0;
  items.forEach(item => {
    total += item.amount;
    const li = document.createElement('li');
    li.innerHTML = '<span class="name"></span><span class="amt">' +
      item.amount.toLocaleString('ar') + ' ₪</span>';
    li.querySelector('.name').textContent = item.name;
    const del = document.createElement('button');
    del.textContent = '✕';
    del.onclick = () => { items = items.filter(i => i !== item); save(); };
    li.appendChild(del);
    list.appendChild(li);
  });
  document.getElementById('total').textContent = total.toLocaleString('ar');
}
function save() { localStorage.setItem('expenses', JSON.stringify(items)); render(); }
document.getElementById('form').onsubmit = e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const amount = Number(document.getElementById('amount').value);
  if (!name || !amount) return;
  items.unshift({ name, amount });
  e.target.reset();
  save();
};
render();
