// frontend/src/pages/Cart.js
import React, { useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  return (
    <div>
      <h2>Cart Items: {cart.length}</h2>
    </div>
  );
}

export default Cart;