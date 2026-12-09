import React from "react";
import Product from "./Product";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Fresh Grocery Store</h1>
      <p className="subtitle">Fresh products at affordable prices</p>

      <div className="product-list">
        <Product
          name="Rice"
          category="Grains"
          price="60"
          icon="🍚"
        />

        <Product
          name="Milk"
          category="Dairy"
          price="30"
          icon="🥛"
        />

        <Product
          name="Apple"
          category="Fruits"
          price="100"
          icon="🍎"
        />

        <Product
          name="Tomato"
          category="Vegetables"
          price="40"
          icon="🍅"
        />
      </div>
    </div>
  );

}

export default App;