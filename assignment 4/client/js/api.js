// api.js - talks to the backend and remembers who is logged in
const API_BASE = '/api';
const TOKEN_KEY = 'samsungShopToken';
const USER_KEY = 'samsungShopUser';

const getToken = () => localStorage.getItem(TOKEN_KEY);
const getUser = () => JSON.parse(localStorage.getItem(USER_KEY) || 'null');

function saveSession({ token, user }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// fetch wrapper: sends/reads JSON, adds the login token, and throws on 4xx/5xx with the server's message
async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth && getToken()) headers.Authorization = 'Bearer ' + getToken();

  const response = await fetch(API_BASE + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Request failed with status ' + response.status);
    error.status = response.status;
    throw error;
  }
  return data;
}

// header: the account icon goes to login.html, or - when logged in - shows a green tick and logs out on click
function renderAccountLink() {
  const account = document.querySelector('a[aria-label="Account"]');
  if (!account) return;
  const user = getUser();
  if (!user) {
    account.href = 'login.html';
    return;
  }
  account.href = '#';
  account.classList.add('cart-btn');                       // same position rules as the cart badge
  account.title = `Logged in as ${user.name} – click to log out`;
  account.setAttribute('aria-label', account.title);
  account.insertAdjacentHTML('beforeend', '<span class="cart-badge" style="background:#1a7f37">&#10003;</span>');
  account.addEventListener('click', event => {
    event.preventDefault();
    if (confirm(`Log out ${user.name}?`)) {
      logout();
      location.href = 'index.html';
    }
  });
}

document.addEventListener('DOMContentLoaded', renderAccountLink);
