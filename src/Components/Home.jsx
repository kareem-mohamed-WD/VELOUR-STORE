import Hero from "./Hero";
import Products from "./Products";
import { useState } from "react";
import BrandSlider from "./BrandSlider";

function Home({ onAddToCart, search, wishlist, onToggleWishlist }) {
  const [filter, setFilter] = useState("all");

  const categories = [
    "all",
    "Men Clothing",
    "Men Shoes",
    "Women Clothing",
    "Women Shoes",
    "Boys Clothing",
    "Boys Shoes",
    "Girls Clothing",
    "Girls Shoes",
  ];

  return (
    <main className="home">
      <div className="categories">
        {categories.map((category, index) => (
          <button
            key={index}
            className={filter === category ? "active" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <Hero />

      <BrandSlider />

      <Products
        onAddToCart={onAddToCart}
        search={search}
        filter={filter}
        wishlist={wishlist}
        onToggleWishlist={onToggleWishlist}
      />
    </main>
  );
}

export default Home;
