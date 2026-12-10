import products from "./data";
import ProductCard from "./ProductCard";

function NewYearEdit({ onAddToCart, wishlist, onToggleWishlist }) {
  // المنتجات المختارة لحملة رأس السنة
  const featuredIds = [1, 2, 4, 7];

  const newYearProducts = products.filter((product) =>
    featuredIds.includes(product.id),
  );

  return (
    <section className="new-year-edit">
      <div className="new-year-edit-heading">
        <span className="edit-eyebrow">THE VELOUR SELECTION</span>

        <h2>
          THE NEW YEAR <span>EDIT.</span>
        </h2>

        <p>
          A new year. A better wardrobe. Discover pieces selected for your next
          chapter.
        </p>

        <div className="edit-divider">
          <span></span>✦<span></span>
        </div>
      </div>

      <div className="new-year-edit-grid">
        {newYearProducts.map((product) => (
          <div className="new-year-edit-card" key={product.id}>
            <ProductCard
              product={product}
              onAddToCart={onAddToCart}
              wishlist={wishlist}
              onToggleWishlist={onToggleWishlist}
            />
          </div>
        ))}
      </div>

      <div className="new-year-edit-bottom">
        <div className="edit-offer-text">
          <span>EXCLUSIVE NEW YEAR OFFER</span>

          <h3>MORE ITEMS. MORE SAVINGS.</h3>

          <p>Buy 3 items and enjoy 10% OFF.</p>
        </div>

        <div className="edit-offer-badge">
          <strong>10%</strong>
          <span>OFF</span>
        </div>
      </div>
    </section>
  );
}

export default NewYearEdit;
