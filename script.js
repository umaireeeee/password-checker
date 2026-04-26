const input = document.getElementById('passwordInput');
const bar = document.getElementById('strengthBar');
const label = document.getElementById('strengthLabel');
const tipsBox = document.getElementById('tips');
const toggleBtn = document.getElementById('toggleBtn');
const lengthSlider = document.getElementById('lengthSlider');
const lengthVal = document.getElementById('lengthVal');
const generateBtn = document.getElementById('generateBtn');
const generatedPassword = document.getElementById('generatedPassword');
const copyBtn = document.getElementById('copyBtn');
const copyMsg = document.getElementById('copyMsg');
const symbolsCheck = document.getElementById('symbols');

// ── Toggle password visibility ──────────────────────────────────────────
toggleBtn.addEventListener('click', () => {
  input.type = input.type === 'password' ? 'text' : 'password';
});

// ── Slider value display ────────────────────────────────────────────────
lengthSlider.addEventListener('input', () => {
  lengthVal.textContent = lengthSlider.value;
});

// ── Check strength on typing ────────────────────────────────────────────
input.addEventListener('input', () => {
  const pwd = input.value;
  const result = checkStrength(pwd);

  bar.style.width = result.percent + '%';
  bar.style.background = result.color;
  label.style.color = result.color;
  label.textContent = pwd.length === 0 ? 'Enter a password above' : result.label;

  tipsBox.innerHTML = '';
  result.tips.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tipsBox.appendChild(li);
  });
});

// ── Strength checker function ───────────────────────────────────────────
function checkStrength(pwd) {
  let score = 0;
  let tips = [];

  const common = ["password","123456","qwerty","abc123","letmein","admin","welcome"];
  if (common.includes(pwd.toLowerCase())) {
    return { percent: 10, color: '#e74c3c', label: '❌ Very Common Password!', tips: ['This password is extremely common — change it immediately!'] };
  }

  if (pwd.length >= 12) score += 2;
  else if (pwd.length >= 8) { score += 1; tips.push('Use at least 12 characters'); }
  else tips.push('Too short — use at least 8 characters');

  if (/[A-Z]/.test(pwd)) score += 1;
  else tips.push('Add uppercase letters (A-Z)');

  if (/[a-z]/.test(pwd)) score += 1;
  else tips.push('Add lowercase letters (a-z)');

  if (/[0-9]/.test(pwd)) score += 1;
  else tips.push('Add numbers (0-9)');

  if (/[!@#$%^&*()_+\-=\[\]{};:\'",.<>?/\\|`~]/.test(pwd)) score += 2;
  else tips.push('Add special characters like !@#$%^&*()');

  if (score >= 6) return { percent: 100, color: '#27ae60', label: '💪 Strong Password!', tips: [] };
  if (score >= 4) return { percent: 60,  color: '#f39c12', label: '⚠️ Medium Password',  tips };
  return               { percent: 25,  color: '#e74c3c', label: '❌ Weak Password',     tips };
}

// ── Generate password ───────────────────────────────────────────────────
generateBtn.addEventListener('click', () => {
  const length = parseInt(lengthSlider.value);
  const useSymbols = symbolsCheck.checked;
  const pwd = generatePassword(length, useSymbols);
  generatedPassword.textContent = pwd;
  copyMsg.textContent = '';
});

function generatePassword(length, useSymbols) {
  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits  = '0123456789';
  const symbols = '!@#$%^&*()';
  let chars = letters + digits + (useSymbols ? symbols : '');

  let pwd = '';
  // ensure at least one of each type
  pwd += letters[Math.floor(Math.random() * letters.length)];
  pwd += digits[Math.floor(Math.random() * digits.length)];
  if (useSymbols) pwd += symbols[Math.floor(Math.random() * symbols.length)];

  for (let i = pwd.length; i < length; i++) {
    pwd += chars[Math.floor(Math.random() * chars.length)];
  }

  // Shuffle
  return pwd.split('').sort(() => Math.random() - 0.5).join('');
}

// ── Copy to clipboard ───────────────────────────────────────────────────
copyBtn.addEventListener('click', () => {
  const pwd = generatedPassword.textContent;
  if (pwd === '—') return;
  navigator.clipboard.writeText(pwd).then(() => {
    copyMsg.textContent = '✅ Password copied to clipboard!';
    setTimeout(() => copyMsg.textContent = '', 2000);
  });
});