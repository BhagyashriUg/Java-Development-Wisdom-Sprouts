const products = [
  {id:1,name:"Classic T-Shirt",category:"Clothing",price:599,image:"images/tshirt.jpg"},
  {id:2,name:"Casual Hoodie",category:"Clothing",price:1199,image:"images/hoodie.jpg"},
  {id:3,name:"Everyday Sneakers",category:"Shoes",price:1899,image:"images/sneakers.jpg"},
  {id:4,name:"Leather Handbag",category:"Accessories",price:1499,image:"images/handbag.jpg"},
  {id:5,name:"Classic Wristwatch",category:"Accessories",price:999,image:"images/watch.jpg"},
  {id:6,name:"Running Shoes",category:"Shoes",price:2199,image:"images/runningshoes.jpg"}
];

let cart = [];
let selectedCategory = "All";

function displayProducts(){
  const searchText = document.getElementById("search").value.toLowerCase();
  const filtered = products.filter(p =>
    (selectedCategory === "All" || p.category === selectedCategory) &&
    p.name.toLowerCase().includes(searchText)
  );
  const list = document.getElementById("product-list");
  if(filtered.length === 0){list.innerHTML = "<p>No products found.</p>";return;}
  list.innerHTML = filtered.map(p => `
    <article class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3>${p.name}</h3>
        <div class="product-bottom"><span class="price">₹${p.price}</span>
          <button class="add-button" onclick="addToCart(${p.id})">Add to cart</button>
        </div>
      </div>
    </article>`).join("");
}

function addToCart(id){
  const item = cart.find(p => p.id === id);
  if(item){item.quantity++;}
  else{cart.push({...products.find(p => p.id === id),quantity:1});}
  displayCart();
}
function changeQuantity(id,change){
  const item = cart.find(p => p.id === id);
  if(!item)return;
  item.quantity += change;
  if(item.quantity <= 0) cart = cart.filter(p => p.id !== id);
  displayCart();
}
function removeFromCart(id){
  cart = cart.filter(p => p.id !== id);
  displayCart();
}
function displayCart(){
  const cartItems = document.getElementById("cart-items");
  document.getElementById("cart-count").textContent = cart.reduce((sum,p)=>sum+p.quantity,0);
  if(cart.length === 0){
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add a product to get started.</p>';
  }else{
    cartItems.innerHTML = cart.map(p => `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}">
        <div><h4>${p.name}</h4><small>₹${p.price} each</small></div>
        <div class="quantity">
          <button onclick="changeQuantity(${p.id},-1)">−</button><span>${p.quantity}</span>
          <button onclick="changeQuantity(${p.id},1)">+</button>
        </div>
        <strong class="line-price">₹${p.price*p.quantity}</strong>
        <button class="remove-button" onclick="removeFromCart(${p.id})">Remove</button>
      </div>`).join("");
  }
  const total = cart.reduce((sum,p)=>sum+p.price*p.quantity,0);
  document.getElementById("subtotal").textContent = "₹"+total;
  document.getElementById("total").textContent = "₹"+total;
}

document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    displayProducts();
  });
});
document.getElementById("search").addEventListener("input",displayProducts);
document.getElementById("checkout").addEventListener("click",()=>{
  if(cart.length === 0){alert("Your cart is empty!");return;}
  alert("Thank you for shopping with StyleCart! Your demo order is confirmed.");
  cart = [];
  displayCart();
});

displayProducts();
displayCart();
