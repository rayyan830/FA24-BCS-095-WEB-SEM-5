// product.js - product detail page: shows the product whose id is in the URL (product.html?id=3)

const productId = Number(new URLSearchParams(location.search).get('id')) || 1;
const detail = document.getElementById('product-detail');
const related = document.getElementById('related-grid');

async function loadProduct() {
  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const products = await response.json();
    const product = products.find(p => p.id === productId);
    if (!product) {
      detail.innerHTML = '<p class="lead">Product not found. <a href="index.html">Back to all products</a></p>';
      return;
    }
    renderProduct(product);
    renderRelated(products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4));
  } catch (error) {
    detail.innerHTML = '<p class="lead">Sorry, this product could not be loaded.</p>';
    console.error('Could not load product:', error);
  }
}

function renderProduct(product) {
  document.title = product.name + ' – Samsung Shop';
  document.querySelector('.bar-title').textContent = product.name;
  // BUY NOW: add one to the cart and go straight to the cart page
  document.querySelector('.btn-buy').onclick = () => {
    addToCart(product, 1);
    location.href = 'cart.html';
  };
  const specRows = Object.entries(product.specs)
    .map(([key, value]) => `<li class="list-group-item d-flex justify-content-between px-0"><span>${key}</span><span>${value}</span></li>`)
    .join('');

  detail.innerHTML = `
    <div class="col-12 col-md-6">
      <div class="detail-img"><img src="${product.image}" alt="${product.name}"></div>
    </div>
    <div class="col-12 col-md-6">
      <span class="badge text-bg-light mb-2">${product.category}</span>
      <h1 class="h2 fw-bold">${product.name}</h1>
      <p class="detail-price mb-1">${formatPrice(product.price)}</p>
      <p class="text-success small">In stock &middot; Free shipping</p>
      <p id="features" class="mt-3">${product.description}</p>
      <ul id="spec" class="list-group list-group-flush mb-4">${specRows}</ul>
      <div class="d-flex flex-wrap gap-3 align-items-end">
        <div>
          <label for="qty" class="form-label small mb-1">Quantity</label>
          <input type="number" id="qty" class="form-control qty-input" value="1" min="1" max="10">
        </div>
        <button type="button" id="add-detail" class="btn btn-dark btn-lg flex-grow-1">Add to Cart</button>
      </div>
      <a href="index.html" class="d-inline-block mt-4">&larr; Back to all products</a>
    </div>`;

  document.getElementById('add-detail').addEventListener('click', () => {
    const qty = Math.min(10, Math.max(1, parseInt(document.getElementById('qty').value, 10) || 1));
    addToCart(product, qty);
    showToast(`${qty} × ${product.name} added to cart`);
  });
}

function renderRelated(list) {
  related.innerHTML = list.map(p => `
    <div class="col">
      <a href="product.html?id=${p.id}" class="card product-card h-100 text-decoration-none">
        <div class="product-img"><img src="${p.image}" alt="${p.name}"></div>
        <div class="card-body"><h3 class="h6 mb-1">${p.name}</h3><p class="price mb-0">${formatPrice(p.price)}</p></div>
      </a>
    </div>`).join('');
}

loadProduct();
