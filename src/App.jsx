import { useEffect, useReducer, useState, useRef } from "react";

import { Navbar, Home, Footer, Intro, Checkout, MyOrders , CustomerSupport } from "./Components"; // =====================================
// CART REDUCER
// =====================================

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingProduct = state.find(
        (item) => item.id === action.payload.id,
      );

      if (existingProduct) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...state, { ...action.payload, quantity: 1 }];
    }

    case "INCREASE_QUANTITY":
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );

    case "DECREASE_QUANTITY":
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      );

    case "REMOVE_FROM_CART":
      return state.filter((item) => item.id !== action.payload);
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
}
// =====================================
// WISHLIST REDUCER
// =====================================

function wishlistReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_WISHLIST": {
      const exists = state.some((item) => item.id === action.payload.id);

      if (exists) { 
        return state.filter((item) => item.id !== action.payload.id);
      }

      return [...state, action.payload];
    }

    case "CLEAR_WISHLIST":
      return [];

    default:
      return state;
  }
}

// =====================================
// APP
// =====================================

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem("orders")) || [];
  });

  // Cart Icon Ref
  const cartIconRef = useRef(null);

  // Get Cart From LocalStorage
  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });
  const [wishlist, wishlistDispatch] = useReducer(wishlistReducer, [], () => {
    try {
      const savedWishlist = localStorage.getItem("wishlist");

      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  // Save Cart To LocalStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // =====================================
  // ADD TO CART ANIMATION
  // =====================================

  function handleAddToCart(product, imageElement) {
    const cartIcon = cartIconRef.current;
    const audio = new Audio("1696.mp3");
    audio.volume = 0.5;
    audio.play();

    if (cartIcon && imageElement) {
      const start = imageElement.getBoundingClientRect();
      const end = cartIcon.getBoundingClientRect();

      const flyingImage = imageElement.cloneNode(true);

      Object.assign(flyingImage.style, {
        position: "fixed",
        left: `${start.left}px`,
        top: `${start.top}px`,
        width: `${start.width}px`,
        height: `${start.height}px`,
        objectFit: "cover",
        borderRadius: "10px",
        zIndex: "9999",
        pointerEvents: "none",
        margin: "0",
      });

      document.body.appendChild(flyingImage);

      const x = end.left + end.width / 2 - (start.left + start.width / 2);

      const y = end.top + end.height / 2 - (start.top + start.height / 2);

      const scale = Math.min(
        end.width / start.width,
        end.height / start.height,
      );

      const animation = flyingImage.animate(
        [
          {
            transform: "translate(0, 0) scale(1)",
            opacity: 1,
          },
          {
            transform: `translate(${x}px, ${y}px) scale(${scale})`,
            opacity: 0.3,
          },
        ],
        {
          duration: 650,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)",
          fill: "forwards",
        },
      );

      animation.onfinish = () => {
        flyingImage.remove();
      };

      // Cart Bounce
      cartIcon.classList.remove("cart-bounce");

      void cartIcon.offsetWidth;

      cartIcon.classList.add("cart-bounce");

      setTimeout(() => {
        cartIcon.classList.remove("cart-bounce");
      }, 500);
    }

    // Add Product
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  }
  function handleToggleWishlist(product) {
    wishlistDispatch({
      type: "TOGGLE_WISHLIST",
      payload: product,
    });
  }
  function handleConfirmOrder(order) {
    const updatedOrders = [...orders, order];

    setOrders(updatedOrders);

    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    dispatch({ type: "CLEAR_CART" });

    setIsCheckoutOpen(false);

    alert("Your order has been placed successfully!");
  }

  // =====================================
  // TOTAL PRICE
  // =====================================

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // =====================================
  // RETURN
  // =====================================

  return (
    <>
      <Intro />
      <Navbar
        cart={cart}
        onCartClick={() => setIsCartOpen(true)}
        onOrdersClick={() => setIsOrdersOpen(true)}
        search={search}
        setSearch={setSearch}
        cartIconRef={cartIconRef}
      />
      <CustomerSupport />

      <Home
        search={search}
        onAddToCart={handleAddToCart}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
      />
      {/* Cart Overlay */}

      <div
        className={`cart-overlay ${isCartOpen ? "active" : ""}`}
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Cart Sidebar */}

      <aside className={`cart-sidebar ${isCartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button
            type="button"
            className="clear-cart-button"
            onClick={() => {
              if (window.confirm("Are you sure you want to clear your cart?")) {
                dispatch({ type: "CLEAR_CART" });
              }
            }}
          >
            <i class="fa-solid fa-broom"></i>
          </button>
          <button
            type="button"
            className="cart-close"
            onClick={() => setIsCartOpen(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="cart-empty">Your shopping cart is empty.</p>
        ) : (
          <>
            <div
              className="cart-list"
              key={cart.map((item) => `${item.id}-${item.quantity}`).join("-")}
            >
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-main">
                    <img
                      className="cart-item-image"
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p>
                        ${item.price} x {item.quantity}
                      </p>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: "DECREASE_QUANTITY",
                            payload: item.id,
                          })
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() =>
                          dispatch({
                            type: "INCREASE_QUANTITY",
                            payload: item.id,
                          })
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: item.id,
                        })
                      }
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <h3>Total: ${totalPrice.toFixed(2)}</h3>

              <button
                type="button"
                className="checkout-button"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
      {isCheckoutOpen && (
        <Checkout
          cart={cart}
          totalPrice={totalPrice}
          onClose={() => setIsCheckoutOpen(false)}
          onConfirm={handleConfirmOrder}
        />
      )}
      {isOrdersOpen && (
        <MyOrders orders={orders} onClose={() => setIsOrdersOpen(false)} />
      )}

      <Footer />
    </>
  );
}

export default App;
