
import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import PageHeading from "./components/PageHeading";
import ProductForm from "./components/ProductForm";
import ProductPreview from "./components/ProductPreview";

function App() {
  // Form states
  const [name, setName] = useState("");
  const [color, setColor] = useState("");
  const [image, setImage] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  // Products array
  const [products, setProducts] = useState([]);

  // Add Product
  function addProduct(event) {
    event.preventDefault();

    if (!name.trim()) return;

    const newProduct = {
      id: Date.now(),
      name: name.trim(),
      color: color.trim(),
      image: image.trim(),
      quantity: Number(quantity),
      price: Number(price),
    };

    setProducts((prevProducts) => [
      ...prevProducts,
      newProduct,
    ]);

    // Clear form
    setName("");
    setColor("");
    setImage("");
    setQuantity("");
    setPrice("");
  }

  return (
    <div className="app">

      {/* Navbar */}
      <Navbar
        logo="Product"
        logoHighlight="Store"
        links={["Dashboard", "Products", "About"]}
      />

      {/* Page Heading */}
      <PageHeading
        title="Product Management"
        description="Add and manage your products easily."
      />

      {/* Main Layout */}
      <div className="main-container">

        {/* Product Form */}
        <ProductForm
          name={name}
          setName={setName}
          color={color}
          setColor={setColor}
          image={image}
          setImage={setImage}
          quantity={quantity}
          setQuantity={setQuantity}
          price={price}
          setPrice={setPrice}
          addProduct={addProduct}
        />

        {/* Product Preview */}
        <ProductPreview
          products={products}
        />

      </div>
    </div>
  );
}

export default App;
