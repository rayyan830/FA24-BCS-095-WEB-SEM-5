// checkout.js - order summary + checkout form validated with regular expressions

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

form.addEventListener('submit', event => {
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

  const name = form.elements.fullname.value.trim();
  const total = formatPrice(cartTotal());
  clearCart();
  renderSummary();
  form.reset();
  formMessage.className = 'alert alert-success mt-3';
  formMessage.textContent = `Thank you, ${name}! Your order of ${total} has been placed.`;
});

renderSummary();
