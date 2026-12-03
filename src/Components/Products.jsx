import products from "./data";
import ProductCard from "./ProductCard";

function Products({ onAddToCart }) {
  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <p className="section-subtitle">OUR COLLECTION</p>

        <h2 className="section-title">Featured Products</h2>

        <p className="section-description">
          Discover our latest and most popular products.
        </p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;
