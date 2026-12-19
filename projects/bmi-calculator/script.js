document.getElementById('calc').onclick = () => {
  const h = Number(document.getElementById('height').value) / 100;
  const w = Number(document.getElementById('weight').value);
  const out = document.getElementById('result');
  if (!h || !w) { out.textContent = 'دخّل الطول والوزن أولًا.'; return; }
  const bmi = w / (h * h);
  let label, emoji;
  if (bmi < 18.5) { label = 'نقص في الوزن'; emoji = '🟡'; }
  else if (bmi < 25) { label = 'وزن طبيعي، أحسنت!'; emoji = '🟢'; }
  else if (bmi < 30) { label = 'زيادة في الوزن'; emoji = '🟠'; }
  else { label = 'سمنة، انتبه لصحتك'; emoji = '🔴'; }
  out.innerHTML = '<div class="big">' + bmi.toFixed(1) + '</div>' + emoji + ' ' + label;
};
