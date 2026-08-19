/* ================================================================== 
STRUCTURE & RESPONSIBILITIES
- payment option
- checkout redirect
==================================================================== */

function paymentOption() {
  const items = document.querySelectorAll('.payment-item');
  const creditCardForm = document.querySelector('.payment-item-credit-card-form');

  if (!items.length || !creditCardForm) return;

  let hasOpen = false;

  items.forEach(item => {
    const dot = item.querySelector('.payment-check-box-dot');
    if (dot.classList.contains('open')) {
      hasOpen = true;
    }
  });

  if (!hasOpen) {
    items.forEach(item => {
      if (item.dataset.item === '2') {
        item.querySelector('.payment-check-box-dot').classList.add('open');
        creditCardForm.classList.add('open');
      }
    });
  }

  items.forEach(item => {
    const btn = item.querySelector('.payment-option-btn');
    const dot = item.querySelector('.payment-check-box-dot');

    btn.addEventListener('click', () => {
      items.forEach(i => {
        i.querySelector('.payment-check-box-dot').classList.remove('open');
      });
      creditCardForm.classList.remove('open');

      dot.classList.add('open');

      if (item.dataset.item === '2') {
        creditCardForm.classList.add('open');
      }
    });
  });
}

function getOrderSummaryText() {
  if (!window.CartAPI) return 'I have completed my order.';

  const items = window.CartAPI.getItems();
  if (!items.length) return 'I have completed my order.';

  const lines = items.map((item) => `${item.name} x${item.quantity} (₹${item.price})`).join(', ');
  const total = `Total: ₹${window.CartAPI.getSubtotal().toFixed(2)}`;

  return `Hi, I have completed my order: ${lines}. ${total}`;
}

function subMitPopUp() {
  const btn = document.querySelector('.payment-submit-btn');
  const closeBtn = document.querySelector('.thank-you-ok-btn');
  const popup = document.querySelector('.payment-thank-you-popup');

  if (!btn || !closeBtn || !popup) return;

  btn.addEventListener('click', () => {
    popup.classList.add('open');
  });

  closeBtn.addEventListener('click', () => {
    popup.classList.remove('open');
    const message = encodeURIComponent(getOrderSummaryText());
    window.location.href = `https://instagram.com/direct/inbox/?text=${message}`;
  });
}

paymentOption();
subMitPopUp();
