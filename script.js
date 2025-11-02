const products = [
  { name: "Bag", price: 70, image: "img/bag.jpg", discount: "10% off", stock: 5 },
  { name: "Ball", price: 250, image: "img/ball.jpg", discount: "15% off", stock: 3 },
  { name: "Soccer Boot", price: 80, image: "img/boots.jpg", discount: "20% off", stock: 12 },
  { name: "Fan", price: 45, image: "img/fan.jpg", discount: "25% off", stock: 8 },
  { name: "Generator", price: 80, image: "img/generator.jpg", discount: "30% off", stock: 15 },
  { name: "Glove", price: 40, image: "img/glove.jpg", discount: "12% off", stock: 7 },
  { name: "Hoodie", price: 40, image: "img/hoodie.jpg", discount: "18% off", stock: 4 },
  { name: "Jersey", price: 55, image: "img/jersey.jpg", discount: "22% off", stock: 2 },
  { name: "Joggers", price: 64, image: "img/joggers.jpg", discount: "17% off", stock: 6 },
  { name: "Laptop", price: 200, image: "img/laptop.jpg", discount: "20% off", stock: 9 },
  { name: "Mouse", price: 25, image: "img/mouse.jpg", discount: "10% off", stock: 11 },
  { name: "Pressure Pot", price: 20, image: "img/pot.jpg", discount: "5% off", stock: 13 },
  { name: "Power Bank", price: 30, image: "img/power_bank.jpg", discount: "25% off", stock: 3 },
  { name: "Sneakers", price: 18, image: "img/sneakers.jpg", discount: "30% off", stock: 10 },
  { name: "Speaker", price: 50, image: "img/speaker.jpg", discount: "35% off", stock: 1 }
];

const container = document.getElementById("product-container");

products.forEach(product => {
  const card = document.createElement("div");
  card.classList.add("product-card");

  const stockText = product.stock <= 3 
    ? `<span class="stock-left">Only ${product.stock} left!</span>` 
    : `<span class="stock-left">${product.stock} products left</span>`;

  card.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      <p class="product-price">$${product.price} <span class="discount">${product.discount}</span></p>
      ${stockText}
      <button class="btn">Add to Cart</button>
    </div>
  `;
  
  container.appendChild(card);
});
