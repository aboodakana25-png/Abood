const display = document.getElementById('display');
  let expr = '';
  const buttons = ['C','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='];
  const keys = document.getElementById('keys');
  buttons.forEach(label => {
    const b = document.createElement('button');
    b.textContent = label;
    if ('÷×−+%'.includes(label)) b.className = 'op';
    if (label === 'C') b.className = 'clear';
    if (label === '=') b.className = 'eq';
    b.onclick = () => press(label);
    keys.appendChild(b);
  });
  function press(label) {
    if (label === 'C') expr = '';
    else if (label === '⌫') expr = expr.slice(0, -1);
    else if (label === '=') {
      try {
        const safe = expr.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
        if (!/^[0-9+\-*/.%() ]+$/.test(safe)) throw new Error('bad');
        expr = String(Math.round(Function('"use strict";return(' + safe + ')')() * 1e10) / 1e10);
      } catch { expr = 'خطأ'; }
    } else {
      if (expr === 'خطأ') expr = '';
      expr += label;
    }
    display.value = expr || '0';
  }
  document.addEventListener('keydown', e => {
    if (/^[0-9.+\-*/%]$/.test(e.key)) press(e.key.replace('*','×').replace('/','÷').replace('-','−'));
    else if (e.key === 'Enter' || e.key === '=') press('=');
    else if (e.key === 'Backspace') press('⌫');
    else if (e.key === 'Escape') press('C');
  });
