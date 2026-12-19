const lengthInput = document.getElementById('length');
lengthInput.oninput = () =>
  document.getElementById('length-value').textContent = lengthInput.value;

function generate() {
  let chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (document.getElementById('numbers').checked) chars += '0123456789';
  if (document.getElementById('symbols').checked) chars += '!@#$%^&*_-';
  const len = Number(lengthInput.value);
  const bytes = new Uint32Array(len);
  crypto.getRandomValues(bytes);
  let password = '';
  bytes.forEach(b => password += chars[b % chars.length]);
  document.getElementById('output').value = password;
  document.getElementById('msg').textContent = '';
}
document.getElementById('generate').onclick = generate;
document.getElementById('copy').onclick = async () => {
  const value = document.getElementById('output').value;
  if (!value) return;
  await navigator.clipboard.writeText(value);
  document.getElementById('msg').textContent = 'تم النسخ ✅';
};
generate();
