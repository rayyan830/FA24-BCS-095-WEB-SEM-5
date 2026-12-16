// cart-page.js - cart.html: list the cart, change quantity, remove items, show the running total

const cartBody = document.getElementById('cart-items');
const emptyMessage = document.getElementById('cart-empty');
const summary = document.getElementById('cart-summary');

function renderCart() {
  emptyMessage.hidden = cart.length > 0;
  summary.hidden = cart.length === 0;

  // map(): one row per item
  cartBody.innerHTML = cart.map(item => `
    <li class="cart-row" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="cart-thumb">
      <div class="cart-info">
        <a href="product.html?id=${item.id}" class="fw-semibold text-dark">${item.name}</a>
        <div class="small text-muted">${formatPrice(item.price)} each</div>
      </div>
      <div class="qty-stepper" aria-label="Quantity for ${item.name}">
        <button type="button" class="btn btn-outline-secondary btn-sm" data-action="decrease" aria-label="Decrease">−</button>
        <input type="number" class="form-control form-control-sm" value="${item.qty}" min="1" aria-label="Quantity">
        <button type="button" class="btn btn-outline-secondary btn-sm" data-action="increase" aria-label="Increase">+</button>
      </div>
      <div class="cart-line fw-bold">${formatPrice(item.price * item.qty)}</div>
      <button type="button" class="btn btn-link text-danger p-0" data-action="remove">Remove</button>
    </li>`).join('');

  // reduce(): totals
  document.getElementById('summary-count').textContent = cartItemCount();
  document.getElementById('summary-subtotal').textContent = formatPrice(cartTotal());
  document.getElementById('summary-total').textContent = formatPrice(cartTotal());
}

// one listener handles +, − and Remove for every row
cartBody.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = Number(button.closest('.cart-row').dataset.id);
  const item = cart.find(i => i.id === id);

  if (button.dataset.action === 'increase') setQuantity(id, item.qty + 1);
  if (button.dataset.action === 'decrease') setQuantity(id, item.qty - 1);
  if (button.dataset.action === 'remove') removeFromCart(id);
  renderCart();
});

// typing a number in the quantity box
cartBody.addEventListener('change', event => {
  if (!event.target.matches('input[type="number"]')) return;
  const id = Number(event.target.closest('.cart-row').dataset.id);
  setQuantity(id, parseInt(event.target.value, 10) || 1);
  renderCart();
});

renderCart();
