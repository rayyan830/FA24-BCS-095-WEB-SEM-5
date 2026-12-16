// products.js - homepage: load products.json with fetch and build the product grid

const grid = document.getElementById('product-grid');
const statusText = document.getElementById('products-status');
let products = [];

async function loadProducts() {
  try {
    const response = await fetch('products.json');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    products = await response.json();
    renderProducts(products);
    statusText.hidden = true;
  } catch (error) {
    statusText.textContent = 'Sorry, the products could not be loaded. Please refresh the page.';
    console.error('Could not load products:', error);
  }
}

// one card for each product, built with map()
function renderProducts(list) {
  grid.innerHTML = list.map(product => `
    <div class="col" ${product.id === 1 ? 'id="mobile"' : ''}${product.id === 6 ? 'id="wearables"' : ''}>
      <article class="card product-card h-100">
        ${product.isNew ? '<span class="tag-new">New</span>' : ''}
        <a href="product.html?id=${product.id}" class="product-img"><img src="${product.image}" alt="${product.name}" loading="lazy"></a>
        <div class="card-body d-flex flex-column">
          <span class="badge text-bg-light align-self-start mb-2">${product.category}</span>
          <h3 class="h6 card-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
          <p class="price mt-auto mb-3">${formatPrice(product.price)}</p>
          <button type="button" class="btn btn-dark w-100 add-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      </article>
    </div>`).join('');
}

// one listener on the grid handles every "Add to Cart" button
grid.addEventListener('click', event => {
  const button = event.target.closest('.add-btn');
  if (!button) return;
  const product = products.find(p => p.id === Number(button.dataset.id));
  addToCart(product, 1);
  showToast(product.name + ' added to cart');
  button.textContent = 'Added ✓';
  setTimeout(() => (button.textContent = 'Add to Cart'), 1200);
});

loadProducts();
