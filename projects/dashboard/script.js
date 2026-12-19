// لوحة عبّود — ساعة وطقس ومؤقّت تركيز ومهام وحِكم
const $ = id => document.getElementById(id);

// الساعة والتحية والتاريخ
function tickClock() {
  const now = new Date();
  $('clock').textContent = now.toLocaleTimeString('en-GB');
  $('date').textContent = now.toLocaleDateString('ar', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const h = now.getHours();
  $('greeting').textContent =
    h < 12 ? 'صباح الخير عبّود ☀️' :
    h < 18 ? 'نهارك سعيد عبّود 👋' : 'مساء الخير عبّود 🌙';
}
tickClock();
setInterval(tickClock, 1000);

// طقس القدس من Open-Meteo
fetch('https://api.open-meteo.com/v1/forecast?latitude=31.77&longitude=35.21' +
      '&current=temperature_2m,relative_humidity_2m,wind_speed_10m')
  .then(r => r.json())
  .then(d => {
    $('weather').textContent = Math.round(d.current.temperature_2m) + '°';
    $('weather-detail').textContent =
      'الرطوبة ' + d.current.relative_humidity_2m + '% · الرياح ' +
      Math.round(d.current.wind_speed_10m) + ' كم/س';
  })
  .catch(() => { $('weather').textContent = 'تعذّر جلب الطقس'; });

// مؤقّت بومودورو 25 دقيقة
let pomoLeft = 25 * 60, pomoTimer = null;
function showPomo() {
  $('pomodoro').textContent =
    String(Math.floor(pomoLeft / 60)).padStart(2, '0') + ':' +
    String(pomoLeft % 60).padStart(2, '0');
}
$('pomo-start').onclick = () => {
  if (pomoTimer) {
    clearInterval(pomoTimer); pomoTimer = null;
    $('pomo-start').textContent = 'كمّل';
    return;
  }
  $('pomo-start').textContent = 'إيقاف مؤقت';
  pomoTimer = setInterval(() => {
    pomoLeft--;
    showPomo();
    if (pomoLeft <= 0) {
      clearInterval(pomoTimer); pomoTimer = null;
      $('pomo-start').textContent = 'ابدأ';
      alert('خلصت جلسة التركيز! خد استراحة 🎉');
      pomoLeft = 25 * 60; showPomo();
    }
  }, 1000);
};
$('pomo-reset').onclick = () => {
  clearInterval(pomoTimer); pomoTimer = null;
  pomoLeft = 25 * 60; showPomo();
  $('pomo-start').textContent = 'ابدأ';
};
showPomo();

// حِكم
const QUOTES = [
  'النجاح يبدأ بخطوة صغيرة تتكرر كل يوم.',
  'لا تقارن بدايتك بمنتصف طريق غيرك.',
  'كل مبرمج محترف كان يومًا مبتدئًا لم يستسلم.',
  'ركّز على التقدم، لا على الكمال.',
  'الوقت الذي تستثمره في التعلم لا يضيع أبدًا.',
  'ابدأ من حيث أنت، واستخدم ما عندك، وافعل ما تستطيع.'
];
let quoteIndex = new Date().getDate() % QUOTES.length;
function showQuote() { $('quote').textContent = '«' + QUOTES[quoteIndex] + '»'; }
$('quote-btn').onclick = () => {
  quoteIndex = (quoteIndex + 1) % QUOTES.length;
  showQuote();
};
showQuote();

// مهام سريعة محفوظة
let tasks = JSON.parse(localStorage.getItem('dashboard-tasks') || '[]');
function renderTasks() {
  const ul = $('todo-list');
  ul.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    if (task.done) li.className = 'done';
    const span = document.createElement('span');
    span.textContent = (task.done ? '☑️ ' : '⬜ ') + task.text;
    span.onclick = () => { task.done = !task.done; saveTasks(); };
    const del = document.createElement('button');
    del.textContent = '✕';
    del.onclick = () => { tasks = tasks.filter(t => t !== task); saveTasks(); };
    li.append(span, del);
    ul.appendChild(li);
  });
}
function saveTasks() {
  localStorage.setItem('dashboard-tasks', JSON.stringify(tasks));
  renderTasks();
}
$('todo-form').onsubmit = e => {
  e.preventDefault();
  const text = $('todo-input').value.trim();
  if (!text) return;
  tasks.unshift({ text, done: false });
  $('todo-input').value = '';
  saveTasks();
};
renderTasks();
