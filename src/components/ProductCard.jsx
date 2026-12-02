
function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image">

        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
          />
        ) : (
          <div
            className="image-placeholder"
            style={{
              backgroundColor:
                product.color || "#71717a",
            }}
          >
            No Image
          </div>
        )}

        <span className="image-badge">
          Product
        </span>

      </div>

      <div className="product-info">

        <p className="category">
          PRODUCT
        </p>

        <h3>{product.name}</h3>

        <p className="product-description">
          Product details and information.
        </p>

        <div className="product-details">

          <div>
            <span>Color</span>
            <strong>
              {product.color || "—"}
            </strong>
          </div>

          <div>
            <span>Quantity</span>
            <strong>
              {product.quantity} Pieces
            </strong>
          </div>

        </div>

        <div className="price-section">

          <div>
            <span>Price</span>
            <h2>
              Rs. {product.price}
            </h2>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;
