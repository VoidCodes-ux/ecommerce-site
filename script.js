// Example products database
const products = [
  { id: 1, name: "Wireless Headphones", price: 129.99, desc: "Immersive sound, noise cancellation, 30hr battery life.", img: "images/product1.jpg" },
  { id: 2, name: "Smartwatch", price: 199.99, desc: "Track fitness, calls, and notifications with style.", img: "images/product2.jpg" },
  { id: 3, name: "Gaming Laptop", price: 1299.99, desc: "Powerful graphics and speed for gaming and work.", img: "images/product3.jpg" }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ---------- PRODUCT PAGE ----------
const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get("id"));
if (productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    document.getElementById("product-img").src = product.img;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = `$${product.price}`;
    document.getElementById("product-desc").textContent = product.desc;

    document.getElementById("add-to-cart").addEventListener("click", () => {
      let quantity = parseInt(document.getElementById("quantity").value);
      let existing = cart.find(item => item.id === product.id);

      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({ ...product, quantity });
      }
      saveCart();
      alert(`${quantity} ${product.name}(s) added to cart!`);
    });
  }
}

// ---------- CART PAGE ----------
function updateCartUI() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (cartItems && cartTotal) {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      let li = document.createElement("li");
      li.textContent = `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`;
      cartItems.appendChild(li);
      total += item.price * item.quantity;
    });

    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
  }
}
updateCartUI();

// ---------- CHECKOUT PAGE ----------
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    cart = [];
    saveCart();
    alert("✅ Order placed successfully! Thank you for shopping with us.");
    window.location.href = "index.html";
  });
}
