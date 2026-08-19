(function () {
  const products = [
    { id: 'mystery-hoodie', name: 'Mystery Hoodie', price: 949 },
    { id: 'mystery-tshirt', name: 'Mystery T-Shirt', price: 600 }
  ];

  function renderCategoryPage() {
    const container = document.querySelector('.category-page .layout-flex');
    if (!container) return;

    container.innerHTML = `
      <div class="custom-category-grid">
        <div class="custom-category-header">
          <h1 class="custom-category-title">Mystery Section</h1>
          <p class="custom-category-subtitle">2 products with image placeholders</p>
        </div>
        <div class="custom-products-grid">
          ${products.map(product => `
            <div class="custom-product-card" data-product-id="${product.id}" data-product-name="${product.name}" data-product-price="${product.price}">
              <!-- Replace this with your product image -->
              <div class="custom-product-image-placeholder">Image Placeholder</div>
              <div class="custom-product-name">${product.name}</div>
              <div class="custom-product-price">₹${product.price}</div>
              <div class="custom-product-actions">
                <button class="custom-qty-btn" data-action="minus">−</button>
                <input type="number" class="custom-product-qty" value="1" min="1" max="50">
                <button class="custom-qty-btn" data-action="plus">+</button>
                <button class="custom-add-to-cart-btn">Add to Cart</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      const card = event.target.closest('.custom-product-card');
      if (!card) return;

      const qtyInput = card.querySelector('.custom-product-qty');
      let qty = parseInt(qtyInput.value, 10) || 1;

      if (event.target.matches('[data-action="minus"]')) {
        qtyInput.value = Math.max(1, qty - 1);
      }

      if (event.target.matches('[data-action="plus"]')) {
        qtyInput.value = Math.min(50, qty + 1);
      }

      if (event.target.matches('.custom-add-to-cart-btn') && window.CartAPI) {
        const quantity = Math.max(1, parseInt(qtyInput.value, 10) || 1);
        window.CartAPI.addItem({
          id: card.dataset.productId,
          name: card.dataset.productName,
          price: Number(card.dataset.productPrice),
          image: ''
        }, quantity);
      }
    });
  }

  renderCategoryPage();
  bindEvents();
})();
