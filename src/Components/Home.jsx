import Hero from "./Hero";
import Products from "./Products";
import { useState } from "react";

function Home({ onAddToCart }) {
  const [search, setSearch] = useState("");

  return (
    <main className="home">
      <Hero />

      <div className="search-container">
        <input
          className="search-input"
          type="text"
          placeholder="Search our collection..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <Products onAddToCart={onAddToCart} search={search} />
    </main>
  );
}

export default Home;
