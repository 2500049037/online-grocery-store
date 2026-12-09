import React from "react";

function Product(props) {
  return (
    <div className="product-card">
      <div className="product-icon">{props.icon}</div>

      <h2>{props.name}</h2>

      <p>Category: {props.category}</p>

      <h3>₹{props.price}</h3>
    </div>
  );
}

export default Product;