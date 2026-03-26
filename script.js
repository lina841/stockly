// panier stocké dans localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " ajouté au panier !");
}

// affichage panier sur cart.html
function displayCart() {
  if (!document.getElementById("cart-items")) return;

  let cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    cartDiv.innerHTML += `<p>${item.name} - ${item.price} DT <button onclick="removeItem(${index})">Supprimer</button></p>`;
    total += item.price;
  });

  document.getElementById("total").innerText = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }
  alert(
    "Commande passée ! Total : " +
      cart.reduce((sum, item) => sum + item.price, 0) +
      " DT"
  );
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// affiche panier au chargement
displayCart();
