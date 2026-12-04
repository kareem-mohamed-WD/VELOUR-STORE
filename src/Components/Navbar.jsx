function Navbar({ cart, onCartClick }) {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a href="#" className="navbar-logo">
          VELOUR <span>STORE</span>
        </a>

        <div className="navbar-links">
          <a href="#" className="navbar-link">
            Home
          </a>
          <a href="#products" className="navbar-link">
            Products
          </a>
          <a href="#about" className="navbar-link">
            About
          </a>
          <a href="#contact" className="navbar-link">
            Contact
          </a>
        </div>

        <div className="navbar-actions" onClick={onCartClick}>
          <a
            href="#cart"
            className="navbar-cart"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <span className="navbar-cart-icon">🛒</span>
            <span className="navbar-cart-text">Cart</span>

              <span className="cart-count">{cartCount}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
