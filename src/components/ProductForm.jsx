
function ProductForm({
  name,
  setName,
  color,
  setColor,
  image,
  setImage,
  quantity,
  setQuantity,
  price,
  setPrice,
  addProduct,
}) {
  return (
    <div className="form-container">

      <h2>Add New Product</h2>

      <p className="form-description">
        Enter your product details below.
      </p>

      <form onSubmit={addProduct}>

        <label>Product Name</label>
        <input
          type="text"
          placeholder="e.g. Nike Shoes"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
        />

        <label>Product Color</label>
        <input
          type="text"
          placeholder="e.g. Black"
          value={color}
          onChange={(event) =>
            setColor(event.target.value)
          }
        />

        <label>Product Image URL</label>
        <input
          type="text"
          placeholder="Paste image URL"
          value={image}
          onChange={(event) =>
            setImage(event.target.value)
          }
        />

        <div className="input-row">

          <div>
            <label>Quantity</label>
            <input
              type="number"
              min="1"
              placeholder="0"
              value={quantity}
              onChange={(event) =>
                setQuantity(event.target.value)
              }
            />
          </div>

          <div>
            <label>Price (Rs.)</label>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={price}
              onChange={(event) =>
                setPrice(event.target.value)
              }
            />
          </div>

        </div>

        <button type="submit">
          + Add Product
        </button>

      </form>
    </div>
  );
}

export default ProductForm;
