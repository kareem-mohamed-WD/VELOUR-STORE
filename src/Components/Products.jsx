import products from "./data";
import ProductCard from "./ProductCard";

function Products({ onAddToCart, search }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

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
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <div className="no-products">
            <div className="empty-icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>

            <h3>No Products Found</h3>

            <p>
              We couldn't find any products matching your search. Try another
              keyword.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Products;
