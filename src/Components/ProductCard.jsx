function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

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
