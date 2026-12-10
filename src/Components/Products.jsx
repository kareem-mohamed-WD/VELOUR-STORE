import products from "./data";
import ProductCard from "./ProductCard";
import { useEffect, useRef } from "react";

function Products({ onAddToCart, search, filter, wishlist, onToggleWishlist }) {
  const sectionRef = useRef(null);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase().trim()),
  );

  const filteredByCategory = filteredProducts.filter((product) => {
    if (filter === "all") return true;
    return product.category === filter;
  });

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const elements = container.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
      },
    );

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();

      if (rect.top < window.innerHeight && rect.bottom > 0) {
        element.classList.add("show");
      } else {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [search, filter, filteredByCategory.length]);

  return (
    <section className="products-section" id="products" ref={sectionRef}>
      <div className="section-heading reveal show">
        <p className="section-subtitle">OUR COLLECTION</p>

        <h2 className="section-title">Featured Products</h2>

        <p className="section-description">
          Discover our latest and most popular products.
        </p>
      </div>

      <div className="products-grid">
        {filteredByCategory.length > 0 ? (
          filteredByCategory.map((product, index) => (
            <div
              className="reveal"
              key={product.id}
              style={{ transitionDelay: `${Math.min(index * 80, 400)}ms` }}
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                wishlist={wishlist}
                onToggleWishlist={onToggleWishlist}
              />
            </div>
          ))
        ) : (
          <div className="no-products reveal show">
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
