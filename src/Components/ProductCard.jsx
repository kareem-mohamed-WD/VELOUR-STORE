function ProductCard({ product, onAddToCart, wishlist, onToggleWishlist }) {
  const isFavorite = wishlist.some((item) => item.id === product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          className={`wishlist-button ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleWishlist(product)}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
        >
          <i
            className={`fa-heart ${isFavorite ? "fa-solid" : "fa-regular"}`}
          ></i>
        </button>

        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3 className="product-name">{product.name}</h3>

        <p className="product-price">${product.price}</p>

        <button
          type="button"
          className="add-to-cart"
          onClick={(e) => {
            const image = e.currentTarget
              .closest(".product-card")
              .querySelector(".product-image");

            onAddToCart(product, image);
          }}
        >
          <i className="fa-solid fa-cart-plus"></i>
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
