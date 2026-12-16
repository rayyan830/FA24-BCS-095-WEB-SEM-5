// auth.js - login.html and register.html: send the form to /api/auth/login or /api/auth/register
const authForm = document.getElementById('login-form') || document.getElementById('register-form');
const isRegister = authForm.id === 'register-form';
const authMessage = document.getElementById('auth-message');
const nextPage = new URLSearchParams(location.search).get('next') || 'index.html';

// keep the ?next= page when switching between login and register
document.getElementById('switch-link').href += location.search;

authForm.addEventListener('submit', async event => {
  event.preventDefault();
  const body = Object.fromEntries(new FormData(authForm));
  const button = authForm.querySelector('button[type="submit"]');
  button.disabled = true;

  try {
    const data = await api(isRegister ? '/auth/register' : '/auth/login', { method: 'POST', body });
    saveSession(data);
    authMessage.className = 'alert alert-success mt-3';
    authMessage.textContent = `${data.message} Welcome, ${data.user.name}! Redirecting…`;
    setTimeout(() => (location.href = nextPage), 900);
  } catch (error) {
    authMessage.className = 'alert alert-danger mt-3';
    authMessage.textContent = error.message;
    button.disabled = false;
  }
});
