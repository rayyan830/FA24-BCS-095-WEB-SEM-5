// checkout.js - order summary + regex-validated form; the order is sent to POST /api/orders (login required)

const form = document.getElementById('checkout-form');
const orderList = document.getElementById('order-items');

// the order summary sits beside the form, so the two fieldsets are stacked in one column
document.querySelector('.checkout-grid').style.gridTemplateColumns = '1fr';

// each field has a regular expression and an error message
const rules = {
  fullname: { regex: /^[A-Za-z][A-Za-z .'-]{2,49}$/, message: 'Enter your full name (letters only, at least 3 characters).' },
  email:    { regex: /^[\w.+-]+@[A-Za-z\d-]+(\.[A-Za-z\d-]+)*\.[A-Za-z]{2,}$/, message: 'Enter a valid email, e.g. name@example.com.' },
  phone:    { regex: /^03\d{2}-?\d{7}$/, message: 'Enter a valid phone number: 03XX-XXXXXXX.' },
  address:  { regex: /^(?=.*[A-Za-z])[A-Za-z\d\s,.#/-]{8,120}$/, message: 'Enter your full address (at least 8 characters).' },
  city:     { regex: /^.+$/, message: 'Please choose a city.' }
};

function validateField(name) {
  const input = form.elements[name];
  const field = input.closest('.field');
  const error = field.querySelector('.error');
  const valid = rules[name].regex.test(input.value.trim());
  field.classList.toggle('has-error', !valid);
  input.setAttribute('aria-invalid', String(!valid));
  error.textContent = valid ? '' : rules[name].message;
  return valid;
}

// check a field as soon as the user leaves it, and again while they fix it
Object.keys(rules).forEach(name => {
  const input = form.elements[name];
  input.addEventListener('blur', () => validateField(name));
  input.addEventListener('input', () => {
    if (input.closest('.field').classList.contains('has-error')) validateField(name);
  });
  input.addEventListener('change', () => validateField(name));
});

function renderSummary() {
  orderList.innerHTML = cart.length
    ? cart.map(item => `<li class="d-flex justify-content-between"><span>${item.qty} × ${item.name}</span><span>${formatPrice(item.price * item.qty)}</span></li>`).join('')
    : '<li class="text-muted">Your cart is empty. <a href="index.html">Add some products</a> first.</li>';
  document.getElementById('order-total').textContent = formatPrice(cartTotal());
}

// only logged-in users can order: show a notice and fill in what we know
const loginNotice = document.getElementById('login-notice');
const user = getUser();
if (!user) {
  loginNotice.hidden = false;
} else {
  form.elements.fullname.value = user.name;
  form.elements.email.value = user.email;
}

form.addEventListener('submit', async event => {
  event.preventDefault();                       // never submit without checking first
  const results = Object.keys(rules).map(validateField);
  const allValid = results.every(Boolean);

  const formMessage = document.getElementById('form-message');
  if (!allValid) {
    formMessage.className = 'alert alert-danger mt-3';
    formMessage.textContent = 'Please fix the highlighted fields before placing your order.';
    form.querySelector('.has-error input, .has-error select').focus();
    return;
  }
  if (cart.length === 0) {
    formMessage.className = 'alert alert-warning mt-3';
    formMessage.textContent = 'Your cart is empty, so there is nothing to order yet.';
    return;
  }
  if (!getToken()) {
    formMessage.className = 'alert alert-warning mt-3';
    formMessage.innerHTML = 'Please <a href="login.html?next=checkout.html">log in</a> to place your order.';
    return;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Placing order…';
  try {
    const shipping = Object.fromEntries(['fullname', 'email', 'phone', 'address', 'city'].map(n => [n, form.elements[n].value.trim()]));
    const order = await api('/orders', {
      method: 'POST',
      auth: true,
      body: { items: cart.map(item => ({ id: item.id, qty: item.qty })), shipping }
    });
    clearCart();
    renderSummary();
    form.reset();
    formMessage.className = 'alert alert-success mt-3';
    formMessage.textContent = `Thank you, ${shipping.fullname}! Order #${String(order.orderId).slice(-6).toUpperCase()} for ${formatPrice(order.total)} has been placed.`;
  } catch (error) {
    formMessage.className = 'alert alert-danger mt-3';
    if (error.status === 401) {
      logout();
      formMessage.innerHTML = 'Your session has expired. Please <a href="login.html?next=checkout.html">log in again</a>.';
    } else {
      formMessage.textContent = 'Order failed: ' + error.message;
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Place order';
  }
});

renderSummary();
