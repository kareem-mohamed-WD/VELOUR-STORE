function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-subtitle">NEW COLLECTION 2026</p>

        <h1 className="hero-title">Discover Your Own Style</h1>

        <p className="hero-description">
          Explore our latest fashion collection. Find your favorite styles and
          upgrade your everyday look with VELOUR STORE.
        </p>

        <a href="#products" className="hero-button">
          SHOP NOW
        </a>
      </div>

      <div className="hero-image-wrapper">
        <img
          className="hero-image"
          src="https://img.kwcdn.com/product/fancy/e7ba2030-635c-4a3e-90de-58961bffcc96.jpg?imageView2/2/w/800/q/70/format/avif"
          alt="Fashion collection preview"
        />
      </div>
    </section>
  );
}

export default Hero;
