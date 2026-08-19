(function () {
  const formatPrice = (price) => `₹${Number(price || 0).toFixed(2)}`;

  const cartItemTemplate = (item) => `
    <div class="cart-page-item" data-product-id="${item.id}">
      <div class="cart-page-item-product">
        <a href="../pages/product.html" class="cart-page-item-image">
          <img src="${item.image || '../assets/images/category_image1.png'}" alt="${item.name}">
        </a>
        <div class="cart-page-item-name-price">
          <div class="cart-page-item-name">${item.name}</div>
          <div class="cart-page-item-price"><span class="cart-page-item-price-text">Price:</span> ${formatPrice(item.price)}</div>
          <div class="cart-item-total cart-item-total-small-device">
            <span class="cart-item-total-text">Total:</span>
            ${formatPrice(item.price * item.quantity)}
          </div>
          <div class="product-count product-count-small-device">
            <div class="product-counter">
              <button class="product-minus-btn">−</button>
              <input type="number" value="${item.quantity}" min="1" max="200" class="product-count-input">
              <button class="product-plus-btn">+</button>
            </div>
          </div>
        </div>
      </div>
      <div class="cart-item-quantity">
        <div class="product-count">
          <div class="product-counter">
            <button class="product-minus-btn">−</button>
            <input type="number" value="${item.quantity}" min="1" max="200" class="product-count-input">
            <button class="product-plus-btn">+</button>
          </div>
        </div>
      </div>
      <div class="cart-item-total cart-item-total-func">${formatPrice(item.price * item.quantity)}</div>
      <div class="cart-item-remove">
        <button class="cart-item-remove-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="25">
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-width="1.5" d="m7.757 16.243l8.486-8.486m0 8.486L7.757 7.757" />
          </svg>
        </button>
      </div>
    </div>
  `;

  const updateSummary = () => {
    if (!window.CartAPI) return;
    const subtotal = window.CartAPI.getSubtotal();

    const subtotalElement = document.querySelector('.cart-page-checkout-subtotal span:last-child');
    const totalElement = document.querySelector('.cart-page-checkout-total-price');
    const subtitle = document.querySelector('.cart-subtitle');

    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
    if (totalElement) totalElement.textContent = formatPrice(subtotal);

    if (subtitle) {
      subtitle.textContent = subtotal > 0
        ? 'Free shipping applied to your order!'
        : 'Your cart is empty. Add products to continue.';
    }
  };

  const renderCartPage = () => {
    if (!window.CartAPI) return;

    const cartItemsRoot = document.querySelector('.cart-page-items');
    if (!cartItemsRoot) return;

    const header = cartItemsRoot.querySelector('.cart-page-items-header');
    const items = window.CartAPI.getItems();

    cartItemsRoot.querySelectorAll('.cart-page-item, .cart-page-empty').forEach((node) => node.remove());

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'cart-page-empty';
      empty.textContent = 'No products in cart yet.';
      cartItemsRoot.appendChild(empty);
    } else {
      header.insertAdjacentHTML('afterend', items.map((item) => cartItemTemplate(item)).join(''));
    }

    updateSummary();
  };

  const setupEvents = () => {
    document.addEventListener('click', (event) => {
      const row = event.target.closest('.cart-page-item');
      if (!row || !window.CartAPI) return;

      const id = row.dataset.productId;
      const input = row.querySelector('.product-count-input');
      const currentQuantity = Math.max(1, Number(input?.value) || 1);

      if (event.target.closest('.cart-item-remove-btn')) {
        window.CartAPI.removeItem(id);
      }

      if (event.target.closest('.product-minus-btn')) {
        window.CartAPI.updateQuantity(id, currentQuantity - 1);
      }

      if (event.target.closest('.product-plus-btn')) {
        window.CartAPI.updateQuantity(id, currentQuantity + 1);
      }
    });

    document.addEventListener('change', (event) => {
      if (!event.target.matches('.cart-page-item .product-count-input') || !window.CartAPI) return;
      const row = event.target.closest('.cart-page-item');
      if (!row) return;
      window.CartAPI.updateQuantity(row.dataset.productId, Number(event.target.value) || 1);
    });

    const clearButton = document.querySelector('.cart-page-items-header-item-btn');
    clearButton?.addEventListener('click', () => {
      window.CartAPI?.clear();
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    setupEvents();
    renderCartPage();
  });

  window.addEventListener('cart:updated', renderCartPage);
})();
