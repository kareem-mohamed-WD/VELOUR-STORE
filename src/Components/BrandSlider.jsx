const brands = [
  { name: "NIKE", color: "#16130f", style: "nike" },
  { name: "ADIDAS", color: "#16130f", style: "adidas" },
  { name: "PUMA", color: "#16130f", style: "puma" },
  { name: "ZARA", color: "#16130f", style: "zara" },
  { name: "CHANEL", color: "#16130f", style: "chanel" },
  { name: "GUCCI", color: "#86642f", style: "gucci" },
  { name: "DIOR", color: "#16130f", style: "dior" },
  { name: "VERSACE", color: "#a9824a", style: "versace" },
  { name: "PRADA", color: "#16130f", style: "prada" },
  { name: "LACOSTE", color: "#176b43", style: "lacoste" },
];

function BrandSlider() {
  return (
    <section className="brand-section">
      <div className="brand-heading">
        <span>OUR PARTNERS</span>َ
        <h2>World's Finest Brands</h2>
        <p>Discover the brands that define timeless style.</p>
      </div>

      <div className="brand-slider">
        <div className="brand-track">
          {[...brands, ...brands].map((brand, index) => (
            <div className="brand-item" key={index}>
              <span
                className={`brand-logo ${brand.style}`}
                style={{ color: brand.color }}
              >
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandSlider;
