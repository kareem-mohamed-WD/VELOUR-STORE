import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "./data";

function ProductDetails({ onAddToCart, wishlist, onToggleWishlist }) {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  // اللون الحالي، ولو مفيش لون متحدد نختار أول لون
  const activeColor =
    product?.colors?.find((color) => color.name === selectedColor?.name) ||
    product?.colors?.[0];

  // الصور الخاصة باللون الحالي
  const activeImages =
    activeColor?.images?.length > 0
      ? activeColor.images
      : product?.images || [product?.image];

  // الصورة الحالية
  const currentImage = activeImages[selectedImage] || activeImages[0];



  // التحكم في الصور من الكيبورد أثناء فتح الزووم
  useEffect(() => {
    if (!isZoomOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsZoomOpen(false);
      }

      if (e.key === "ArrowRight") {
        setSelectedImage((prev) => (prev + 1) % activeImages.length);
      }

      if (e.key === "ArrowLeft") {
        setSelectedImage(
          (prev) => (prev - 1 + activeImages.length) % activeImages.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isZoomOpen, activeImages.length]);

  if (!product) {
    return (
      <main className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  const isFavorite = wishlist.some((item) => item.id === product.id);

  // اختيار لون جديد
  const handleColorChange = (color) => {
    setSelectedColor(color);
    setSelectedImage(0);
  };

  // إضافة المنتج للسلة
  const handleAddToCart = () => {
    onAddToCart(
      {
        ...product,
        selectedColor: activeColor,
        selectedSize,
        quantity,
      },
      document.querySelector(".details-main-image"),
    );
  };

  // الصورة السابقة
  const handlePreviousImage = () => {
    setSelectedImage(
      (prev) => (prev - 1 + activeImages.length) % activeImages.length,
    );
  };

  // الصورة التالية
  const handleNextImage = () => {
    setSelectedImage((prev) => (prev + 1) % activeImages.length);
  };

  return (
    <main className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      <section className="product-details-container">
        {/* PRODUCT GALLERY */}

        <div className="product-gallery">
          {/* THUMBNAILS */}

          <div className="product-thumbnails">
            {activeImages.map((image, index) => (
              <button
                key={`${activeColor?.name || "default"}-${index}`}
                type="button"
                className={selectedImage === index ? "active" : ""}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>

          {/* MAIN IMAGE */}

          <div className="product-main-image">
            {product.badge && (
              <span className="details-badge">{product.badge}</span>
            )}

            <button
              type="button"
              className="details-image-zoom"
              onClick={() => setIsZoomOpen(true)}
              aria-label="Zoom product image"
            >
              <img
                className="details-main-image"
                src={currentImage}
                alt={`${product.name} - ${activeColor?.name || ""}`}
              />

              <span className="zoom-icon">
                <i className="fa-solid fa-magnifying-glass-plus"></i>
              </span>
            </button>
          </div>
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-details-info">
          <p className="details-category">{product.category}</p>

          <h1>{product.name}</h1>

          <div className="details-rating">
            <span>★</span>
            <strong>{product.rating}</strong>
            <span className="rating-text">Customer Rating</span>
          </div>

          <p className="details-price">
            EGP {product.price.toLocaleString("en-US")}
          </p>

          <p className="details-description">{product.description}</p>

          {/* COLORS */}

          <div className="details-option">
            <h3>
              Color:
              <span>{activeColor?.name || " Select Color"}</span>
            </h3>

            <div className="details-colors">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                  className={activeColor?.name === color.name ? "active" : ""}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => handleColorChange(color)}
                />
              ))}
            </div>
          </div>

          {/* SIZES */}

          <div className="details-option">
            <h3>
              Size:
              <span>{selectedSize || " Select Size"}</span>
            </h3>

            <div className="details-sizes">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={selectedSize === size ? "active" : ""}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* QUANTITY */}

          <div className="details-option">
            <h3>Quantity</h3>

            <div className="details-quantity">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((prev) => Math.min(product.stock, prev + 1))
                }
              >
                +
              </button>
            </div>
          </div>

          {/* STOCK */}

          <p className="details-stock">
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of Stock"}
          </p>

          {/* ACTIONS */}

          <div className="details-actions">
            <button
              type="button"
              className="details-add-cart"
              disabled={product.stock === 0}
              onClick={handleAddToCart}
            >
              <i className="fa-solid fa-cart-plus"></i>
              Add To Cart
            </button>

            <button
              type="button"
              className={`details-wishlist ${isFavorite ? "active" : ""}`}
              onClick={() => onToggleWishlist(product)}
              aria-label="Toggle wishlist"
            >
              <i
                className={`fa-heart ${isFavorite ? "fa-solid" : "fa-regular"}`}
              ></i>
            </button>
          </div>

          {/* PRODUCT DETAILS */}

          <div className="details-extra">
            <p>
              <strong>SKU:</strong> {product.sku}
            </p>

            <p>
              <strong>Material:</strong> {product.material}
            </p>

            <p>
              <strong>Fit:</strong> {product.fit}
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT FEATURES */}

      <section className="product-features">
        <h2>Product Features</h2>

        <ul>
          {product.features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </section>

      {/* IMAGE ZOOM / LIGHTBOX */}

      {isZoomOpen && (
        <div className="product-lightbox" onClick={() => setIsZoomOpen(false)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setIsZoomOpen(false)}
            aria-label="Close image"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <button
            type="button"
            className="lightbox-arrow lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              handlePreviousImage();
            }}
            aria-label="Previous image"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={currentImage} alt={product.name} />

            <p>
              {selectedImage + 1} / {activeImages.length}
            </p>
          </div>

          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              handleNextImage();
            }}
            aria-label="Next image"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      )}
    </main>
  );
}

export default ProductDetails;
