import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Logger from "./Logger";

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 599 },
  { id: 3, name: "Headphones", price: 199 },
];
// 3. State lifted to parent App component
function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div>
      <h1>Shopping App</h1>

      <ProductList products={products} addToCart={addToCart} />
      <Cart cartItems={cartItems} />

      <hr />

      <Logger />
    </div>
  );
}

export default App;
