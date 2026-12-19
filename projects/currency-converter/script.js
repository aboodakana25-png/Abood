const CURRENCIES = { USD:'دولار أمريكي', ILS:'شيكل', JOD:'دينار أردني', EGP:'جنيه مصري',
  SAR:'ريال سعودي', AED:'درهم إماراتي', EUR:'يورو', GBP:'جنيه إسترليني', TRY:'ليرة تركية', KWD:'دينار كويتي' };
const fromSel = document.getElementById('from'), toSel = document.getElementById('to');
for (const code in CURRENCIES) {
  fromSel.add(new Option(code + ' — ' + CURRENCIES[code], code));
  toSel.add(new Option(code + ' — ' + CURRENCIES[code], code));
}
fromSel.value = 'USD'; toSel.value = 'ILS';
let rates = null;
async function load() {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    rates = (await res.json()).rates;
    convert();
  } catch { document.getElementById('result').textContent = 'تعذّر جلب الأسعار، جرّب لاحقًا.'; }
}
function convert() {
  if (!rates) return;
  const amount = Number(document.getElementById('amount').value) || 0;
  const value = amount / rates[fromSel.value] * rates[toSel.value];
  document.getElementById('result').innerHTML =
    '<div class="big">' + value.toLocaleString('ar', {maximumFractionDigits:2}) + ' ' + toSel.value + '</div>' +
    amount.toLocaleString('ar') + ' ' + fromSel.value + ' = ' + value.toFixed(2) + ' ' + toSel.value;
}
['amount','from','to'].forEach(id => document.getElementById(id).oninput = convert);
document.getElementById('swap').onclick = () => {
  [fromSel.value, toSel.value] = [toSel.value, fromSel.value]; convert();
};
load();
