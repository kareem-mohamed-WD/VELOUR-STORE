import { Link } from "react-router-dom";

function ProductCard({ product, wishlist, onToggleWishlist }) {
  const isFavorite = wishlist.some((item) => item.id === product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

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

        <Link to={`/product/${product.id}`}>
          <img
            className="product-image"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </Link>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <Link to={`/product/${product.id}`} className="product-details-link">
          <h3 className="product-name">{product.name}</h3>
        </Link>

        <p className="product-price">${product.price}</p>

        <Link
          to={`/product/${product.id}`}
          className="product-details-button"
          aria-label="View product details"
          title="تفاصيل المنتج"
        >
          <i className="fa-solid fa-arrow-up-right-from-square"></i>
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
