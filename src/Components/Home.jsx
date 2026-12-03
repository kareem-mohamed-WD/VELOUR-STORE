import Hero from "./Hero";
import Products from "./Products";

function Home({ onAddToCart }) {
  return (
    <main className="home">
      <Hero />

      <Products onAddToCart={onAddToCart} />
    </main>
  );
}

export default Home;
