const checkoutProducts = document.getElementById("checkout-products");
const checkoutSubtotal = document.getElementById("checkout-subtotal");
const checkoutShipping = document.getElementById("checkout-shipping");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutItemCount = document.getElementById("checkout-item-count");
const checkoutForm = document.getElementById("checkout-form");
const placeOrderBtn = document.getElementById("place-order-btn");

// Replace this with your WhatsApp number in international format
const WHATSAPP_NUMBER = "201044582153";

const SHIPPING_PRICE = 50;

let cartData = JSON.parse(localStorage.getItem("cartProducts")) || [];

// Format price
function formatPrice(price) {
  return `LE ${Number(price).toFixed(2)}`;
}

// Get current language
function getLanguage() {
  return window.getCurrentLanguage ? window.getCurrentLanguage() : "en";
}

// Render checkout products
function showCheckoutProducts() {
  const isArabic = getLanguage() === "ar";

  if (cartData.length === 0) {
    checkoutProducts.innerHTML = `
      <div class="checkout-empty">
        <i class="fa-solid fa-cart-shopping"></i>
        <p>
          ${isArabic ? "سلة التسوق فارغة" : "Your cart is empty"}
        </p>
        <a href="products.html">
          ${isArabic ? "استكشف المنتجات" : "Explore Products"}
        </a>
      </div>
    `;

    checkoutItemCount.textContent = "0";
    checkoutSubtotal.textContent = formatPrice(0);
    checkoutShipping.textContent = formatPrice(0);
    checkoutTotal.textContent = formatPrice(0);

    placeOrderBtn.disabled = true;

    return;
  }

  placeOrderBtn.disabled = false;

  let subtotal = 0;
  let totalQuantity = 0;

  let html = "";

  cartData.forEach((product) => {
    const price = Number(product.price);
    const quantity = Number(product.quantity);

    const productTotal = price * quantity;

    subtotal += productTotal;
    totalQuantity += quantity;

    html += `
      <div class="checkout-product">

        <div class="checkout-product-image">
          <img
            src="${product["image-1"]}"
            alt="${product.name}"
          />
        </div>

        <div class="checkout-product-info">
          <h3>${product.name}</h3>
          <p>
            ${isArabic ? "الكمية" : "Qty"}: ${quantity}
          </p>
        </div>

        <strong class="checkout-product-price">
          ${formatPrice(productTotal)}
        </strong>

      </div>
    `;
  });

  checkoutProducts.innerHTML = html;

  const shipping = SHIPPING_PRICE;
  const total = subtotal + shipping;

  checkoutItemCount.textContent = totalQuantity;

  checkoutSubtotal.textContent = formatPrice(subtotal);
  checkoutShipping.textContent = formatPrice(shipping);
  checkoutTotal.textContent = formatPrice(total);
}

// Generate WhatsApp message
function createOrderMessage(customer) {
  const isArabic = getLanguage() === "ar";

  let subtotal = 0;

  let message = isArabic
    ? `طلب جديد من متجر حِتَّة\n\n`
    : `New Order - Hetta Store\n\n`;

  message += isArabic ? `بيانات العميل:\n` : `Customer Information:\n`;

  message += isArabic
    ? `الاسم: ${customer.name}\n`
    : `Name: ${customer.name}\n`;

  message += isArabic
    ? `رقم الهاتف: ${customer.phone}\n`
    : `Phone: ${customer.phone}\n`;

  message += isArabic
    ? `المدينة: ${customer.city}\n`
    : `City: ${customer.city}\n`;

  message += isArabic
    ? `العنوان: ${customer.address}\n\n`
    : `Address: ${customer.address}\n\n`;

  message += isArabic ? `تفاصيل الطلب:\n` : `Order Details:\n`;

  cartData.forEach((product, index) => {
    const price = Number(product.price);
    const quantity = Number(product.quantity);
    const productTotal = price * quantity;

    subtotal += productTotal;

    message += `
${index + 1}. ${product.name}
${isArabic ? "الكمية" : "Quantity"}: ${quantity}
${isArabic ? "السعر" : "Price"}: ${formatPrice(productTotal)}

`;
  });

  const shipping = SHIPPING_PRICE;
  const total = subtotal + shipping;

  message += isArabic
    ? `المجموع الفرعي: ${formatPrice(subtotal)}\n`
    : `Subtotal: ${formatPrice(subtotal)}\n`;

  message += isArabic
    ? `الشحن: ${formatPrice(shipping)}\n`
    : `Shipping: ${formatPrice(shipping)}\n`;

  message += isArabic
    ? `الإجمالي: ${formatPrice(total)}\n`
    : `Total: ${formatPrice(total)}\n`;

  if (customer.notes) {
    message += isArabic
      ? `\nملاحظات: ${customer.notes}`
      : `\nNotes: ${customer.notes}`;
  }

  return message;
}

// Submit order
checkoutForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (cartData.length === 0) {
    return;
  }

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add your WhatsApp number first.");
    return;
  }

  const customer = {
    name: document.getElementById("customer-name").value.trim(),
    phone: document.getElementById("customer-phone").value.trim(),
    city: document.getElementById("customer-city").value.trim(),
    address: document.getElementById("customer-address").value.trim(),
    notes: document.getElementById("customer-notes").value.trim(),
  };

  const message = createOrderMessage(customer);

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

// Update products when language changes
document.addEventListener("languageChanged", function () {
  showCheckoutProducts();
});

// Initialize
showCheckoutProducts();
