// Регулярний вираз із завдання:
const EMAIL_RE = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

const form = document.getElementById('subscribeForm');
const email = document.getElementById('email');
const emailWrap = document.getElementById('emailWrap');
const successDialog = document.getElementById('successDialog');
const successEmail = document.getElementById('successEmail');
const shell = document.getElementById('shell');
const submitBtn = document.getElementById('submitBtn');
const closeDialogBtn = document.getElementById('closeDialogBtn');

// Жива підсвітка валідності + блокування кнопки поки не валідно
email.addEventListener('input', () => {
  const ok = EMAIL_RE.test(email.value.trim());
  emailWrap.classList.toggle('error', email.value && !ok);
  submitBtn.disabled = !ok;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = email.value.trim();
  const ok = EMAIL_RE.test(value);
  emailWrap.classList.toggle('error', !ok);
  if (!ok) return;

  // Ховаємо форму і показуємо dialog з email користувача
  form.classList.add('hidden');
  successEmail.textContent = value;

  if (typeof successDialog.showModal === 'function') {
    successDialog.showModal();
  } else {
    // Фолбек для дуже старих браузерів
    alert('Успішна підписка: ' + value);
  }
});

// Після закриття діалогу показуємо короткий меседж під карткою (опційно)
successDialog.addEventListener('close', () => {
  const msg = document.createElement('p');
  msg.textContent = 'Ви підписані на розсилку.';
  msg.style.margin = '16px 0 0';
  msg.style.color = '#a7f3d0';
  shell.appendChild(msg);
});

// Клавіатурна доступність: закриття Esc — вбудоване в <dialog>
closeDialogBtn.addEventListener('click', () => successDialog.close());
