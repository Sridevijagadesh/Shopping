// store the variable

let allProduct = [];
let cart = [];

let fetchData = async () => {
  let data = await fetch("https://dummyjson.com/products");
  let json = await data.json();
  console.log(json.products);
  allProduct = json.products;
  displayAllProduct(allProduct);
};

// display the product
let displayAllProduct = (products) => {
  let result = products.map((item) => {
    return `
    <div class="product-content">
    <img src=${item.thumbnail} alt="loading"/>
    <h3>${item.title}</h3>
    <h4>${item.price}</h4>
    <div >
    <h3>${getStarRating(item.rating)}</h3>
    <button style="padding: 5px 15px; margin:0 0 10px" class="button" data-id=${item.id}>Add to cart</button>
    </div>
    </div>
    
    `;
  });
  document.querySelector(".container").innerHTML = result.join(" ");
};

// RATING

function getStarRating(rating) {
  let full = Math.floor(rating);

  let star = "";
  for (let i = 0; i < full; i++) {
    star = star + "⭐";
  }
  return star;
}

// SERACH BAR

let searchBar = () => {
  let searchValue = document.querySelector(".search-bar").value.toLowerCase();
  let filter = allProduct.filter((item) => {
    return item.title.toLowerCase().includes(searchValue);
  });
  displayAllProduct(filter);
};
// adding to cart

let addToCart = (id) => {
  let product = allProduct.find((item) => item.id === id);

  if (!cart.some((item) => item.id === id)) {
    cart.push(product);
  }
  updatingCartCount();
  displayCart();
};

// updating thecount

let updatingCartCount = () => {
  document.querySelector(".count-cart").innerHTML = cart.length;
};

//display Cart in  html

let displayCart = () => {
  if (cart.length === 0) {
    document.querySelector(".cart").innerHTML = "<h2>Cart is Empty !</h2>";
    return;
  }
  let result = cart.map((item) => {
    return `
    <div class="cart-item">
      <img src="${item.thumbnail}"></img>
      <h3>${item.title}</h3>
      <h4>${item.price}</h4>
    </div>;`;
  });
  document.querySelector(".cart").innerHTML = result.join(" ");
};

//
const init = () => {
  fetchData();
  document.querySelector(".container");
  addEventListener("click", (e) => {
    if (e.target.classList.contains("button")) {
      let id = Number(e.target.dataset.id);
      addToCart(id);
    }
  });
};
console.log(cart);

init();
