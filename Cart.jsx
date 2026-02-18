import React from "react";
// 2. Cart component (shows added items and total count)
function Cart({ cartItems }) {
  return (
    <div>
      <h2>Cart</h2>
      <p>Total items: {cartItems.length}</p>

      <ul>
        {cartItems.map((item, index) => (
          <li key={index}>
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Cart;
