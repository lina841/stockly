// ===============================
// CONFIG
// ===============================
const CART_KEY = "cart";

// ===============================
// STORAGE FUNCTIONS
// ===============================
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ===============================
// ADD TO CART
// ===============================
function addToCart(name, price) {
  const cart = getCart();
  cart.push({ name, price });
  saveCart(cart);
  alert(`${name} ajouté au panier !`);
}

// ===============================
// DISPLAY CART
// ===============================
function displayCart() {
  const cartContainer = document.getElementById("cart-items");
  if (!cartContainer) return;

  cartContainer.innerHTML = "";
  const cart = getCart();
  let total = 0;

  cart.forEach((item, index) => {
    const p = document.createElement("p");
    p.textContent = `${item.name} - ${item.price} DT `;

    const btn = document.createElement("button");
    btn.textContent = "Supprimer";
    btn.addEventListener("click", () => removeItem(index));

    p.appendChild(btn);
    cartContainer.appendChild(p);

    total += item.price;
  });

  const totalElement = document.getElementById("total");
  if (totalElement) {
    totalElement.textContent = total;
  }
}

// ===============================
// REMOVE ITEM
// ===============================
function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  displayCart();
}

// ===============================
// CHECKOUT
// ===============================
function checkout() {
  const cart = getCart();

  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  alert(`Commande passée ! Total : ${total} DT`);

  saveCart([]);
  displayCart();
}

// ===============================
// EVENTS (ADD BUTTONS)
// ===============================
function setupAddButtons() {
  document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price);
      addToCart(name, price);
    });
  });
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  displayCart();
  setupAddButtons();
});