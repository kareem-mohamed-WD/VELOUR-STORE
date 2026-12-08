
import { useState } from "react";
function Navbar({
  cart,
  onCartClick,
  search,
  setSearch,
  cartIconRef,
  onOrdersClick,
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#" className="navbar-logo">
          VELOUR <span>STORE</span>
        </a>
        <button
          type="button"
          className="search-toggle"
          onClick={() => setIsSearchOpen((prev) => !prev)}
          aria-label="Toggle search"
          aria-expanded={isSearchOpen}
        >
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>

        <div className={`search-container ${isSearchOpen ? "is-open" : ""}`}>
          <input
            className="search-input"
            type="text"
            placeholder="Search our collection..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button type="button" className="navbar-orders" onClick={onOrdersClick}>
          <i className="fa-solid fa-box-open"></i>
          <span>My Orders</span>
        </button>

        <div className="navbar-actions">
          <button
            ref={cartIconRef}
            type="button"
            className="navbar-cart"
            onClick={onCartClick}
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <span className="navbar-cart-icon">
              <i className="fa-solid fa-bag-shopping"></i>
            </span>

            <span className="navbar-cart-text">Cart</span>

            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
