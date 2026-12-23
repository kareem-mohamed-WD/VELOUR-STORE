import { useEffect, useReducer, useState, useRef } from "react";

import {
  Navbar,
  Home,
  Footer,
  Intro,
  Checkout,
  MyOrders,
  CustomerSupport,
  Notification,
} from "./Components";

// =====================================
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
  // =====================================
  // UI STATES
  // =====================================

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [search, setSearch] = useState("");

  // =====================================
  // ORDERS STATE
  // =====================================

  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("orders")) || [];
    } catch {
      return [];
    }
  });

  // =====================================
  // CART ICON REF
  // =====================================

  const cartIconRef = useRef(null);

  // =====================================
  // CART STATE
  // =====================================

  const [cart, dispatch] = useReducer(cartReducer, [], () => {
    try {
      const savedCart = localStorage.getItem("cart");

      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // =====================================
  // WISHLIST STATE
  // =====================================

  const [wishlist, wishlistDispatch] = useReducer(wishlistReducer, [], () => {
    try {
      const savedWishlist = localStorage.getItem("wishlist");

      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  // =====================================
  // NOTIFICATION STATE
  // =====================================

  const [notification, setNotification] = useState(null);

  const notificationTimer = useRef(null);

  // =====================================
  // NOTIFICATION FUNCTIONS
  // =====================================

  function showNotification(message, type = "success") {
    clearTimeout(notificationTimer.current);

    setNotification({
      message,
      type,
    });

    notificationTimer.current = setTimeout(() => {
      setNotification(null);
      notificationTimer.current = null;
    }, 3000);
  }

  function closeNotification() {
    clearTimeout(notificationTimer.current);

    notificationTimer.current = null;

    setNotification(null);
  }

  // Cleanup Notification Timer

  useEffect(() => {
    return () => {
      clearTimeout(notificationTimer.current);
    };
  }, []);

  // =====================================
  // SAVE CART TO LOCALSTORAGE
  // =====================================

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // =====================================
  // SAVE WISHLIST TO LOCALSTORAGE
  // =====================================

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // =====================================
  // SAVE ORDERS TO LOCALSTORAGE
  // =====================================

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // =====================================
  // ADD TO CART
  // =====================================

  function handleAddToCart(product) {
    // Play Sound

    const audio = new Audio("1696.mp3");

    audio.volume = 0.5;

    audio.play().catch(() => {});

    // Cart Animation

    const cartIcon = cartIconRef.current;

    if (cartIcon) {
      cartIcon.classList.remove("cart-bounce");

      void cartIcon.offsetWidth;

      cartIcon.classList.add("cart-bounce");

      setTimeout(() => {
        cartIcon.classList.remove("cart-bounce");
      }, 500);
    }

    // Update Cart

    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });

    // Notification

    showNotification(`${product.name} added to cart!`, "success");
  }

  // =====================================
  // INCREASE QUANTITY
  // =====================================

  function handleIncreaseQuantity(productId) {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: productId,
    });
  }

  // =====================================
  // DECREASE QUANTITY
  // =====================================

  function handleDecreaseQuantity(productId) {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: productId,
    });
  }

  // =====================================
  // REMOVE FROM CART
  // =====================================

  function handleRemoveFromCart(product) {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: product.id,
    });

    showNotification(`${product.name} removed from cart!`, "error");
  }

  // =====================================
  // CLEAR CART
  // =====================================

  function handleClearCart() {
    if (cart.length === 0) {
      showNotification("Your cart is already empty!", "warning");

      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to clear your cart?",
    );

    if (!confirmed) return;

    dispatch({
      type: "CLEAR_CART",
    });

    showNotification("Your cart has been cleared!", "success");
  }

  // =====================================
  // TOGGLE WISHLIST
  // =====================================

  function handleToggleWishlist(product) {
    const isAlreadyFavorite = wishlist.some((item) => item.id === product.id);

    wishlistDispatch({
      type: "TOGGLE_WISHLIST",
      payload: product,
    });

    if (isAlreadyFavorite) {
      showNotification("Removed from wishlist!", "warning");
    } else {
      showNotification("Added to wishlist!", "success");
    }
  }

  // =====================================
  // CONFIRM ORDER
  // =====================================

  function handleConfirmOrder(order) {
    const updatedOrders = [...orders, order];

    setOrders(updatedOrders);

    dispatch({
      type: "CLEAR_CART",
    });

    setIsCheckoutOpen(false);

    showNotification("Your order has been placed successfully!", "success");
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
      {/* Intro */}

      <Intro />

      {/* Navbar */}

      <Navbar
        cart={cart}
        onCartClick={() => setIsCartOpen(true)}
        onOrdersClick={() => setIsOrdersOpen(true)}
        search={search}
        setSearch={setSearch}
        cartIconRef={cartIconRef}
      />

      {/* Customer Support */}

      <CustomerSupport />

      {/* Home */}

      <Home
        search={search}
        onAddToCart={handleAddToCart}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* =====================================
          CART OVERLAY
      ===================================== */}

      <div
        className={`cart-overlay ${isCartOpen ? "active" : ""}`}
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* =====================================
          CART SIDEBAR
      ===================================== */}

      <aside className={`cart-sidebar ${isCartOpen ? "open" : ""}`}>
        {/* Cart Header */}

        <div className="cart-header">
          <h2>Shopping Cart</h2>

          {/* Clear Cart */}

          <button
            type="button"
            className="clear-cart-button"
            onClick={handleClearCart}
          >
            <i className="fa-solid fa-broom"></i>
          </button>

          {/* Close Cart */}

          <button
            type="button"
            className="cart-close"
            onClick={() => setIsCartOpen(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Cart Content */}

        {cart.length === 0 ? (
          <p className="cart-empty">Your shopping cart is empty.</p>
        ) : (
          <>
            {/* Cart List */}

            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  {/* Product Info */}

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

                  {/* Product Actions */}

                  <div className="cart-item-actions">
                    {/* Quantity Control */}

                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => handleDecreaseQuantity(item.id)}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => handleIncreaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>

                    {/* Remove Product */}

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => handleRemoveFromCart(item)}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Footer */}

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

      {/* =====================================
          CHECKOUT
      ===================================== */}

      {isCheckoutOpen && (
        <Checkout
          cart={cart}
          totalPrice={totalPrice}
          onClose={() => setIsCheckoutOpen(false)}
          onConfirm={handleConfirmOrder}
        />
      )}

      {/* =====================================
          MY ORDERS
      ===================================== */}

      {isOrdersOpen && (
        <MyOrders orders={orders} onClose={() => setIsOrdersOpen(false)} />
      )}

      {/* =====================================
          NOTIFICATION
      ===================================== */}

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={closeNotification}
        />
      )}

      {/* Footer */}

      <Footer />
    </>
  );
}

export default App;
