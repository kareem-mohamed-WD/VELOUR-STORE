import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Footer from "./Components/Footer";

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  function increaseQuantity(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decreaseQuantity(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <>
      <Navbar cart={cart} />

      <Home onAddToCart={addToCart} />

      <section className="cart-section" id="cart">
        <div className="section-heading">
          <p className="section-subtitle">YOUR ORDER</p>
          <h2 className="cart-title">Shopping Cart</h2>
        </div>

        {cart.length === 0 ? (
          <p className="cart-empty">Your shopping cart is empty.</p>
        ) : (
          <div className="cart-content">
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-main">
                    <img
                      className="cart-item-image"
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />

                    <div className="cart-item-info">
                      <h3 className="cart-item-name">{item.name}</h3>

                      <p className="cart-item-price">
                        ${item.price} × {item.quantity}
                      </p>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        className="quantity-button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        -
                      </button>

                      <span className="quantity-value">{item.quantity}</span>

                      <button
                        type="button"
                        className="quantity-button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="cart-total">Total: ${totalPrice.toFixed(2)}</h3>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default App;
