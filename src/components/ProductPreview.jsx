
import ProductCard from "./ProductCard";
import EmptyMessage from "./EmptyMessage";

function ProductPreview({ products }) {
  return (
    <div className="preview-container">

      <div className="preview-heading">

        <h2>Product Preview</h2>

        <span className="badge">
          {products.length}{" "}
          {products.length === 1
            ? "Product"
            : "Products"}
        </span>

      </div>

      {products.length === 0 ? (
        <EmptyMessage
          title="No Products Yet"
          description="Add your first product using the form."
        />
      ) : (
        <div className="preview-grid">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default ProductPreview;
