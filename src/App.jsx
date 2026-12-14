import { useEffect, useReducer, useState, useRef } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import {
  Navbar,
  Home,
  Footer,
  Intro,
  Checkout,
  MyOrders,
  CustomerSupport,
  ProductDetails,
  Toast,
} from "./Components";

// =====================================
// CART ITEM IDENTIFIER
// =====================================

function getCartItemKey(item) {
  return `${item.id}-${item.selectedColor?.name || "default"}-${item.selectedSize || "default"}`;
}

// =====================================
// CART REDUCER
// =====================================

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const newItem = action.payload;
      const newQuantity = Math.max(1, Number(newItem.quantity) || 1);

      const existingProduct = state.find(
        (item) => getCartItemKey(item) === getCartItemKey(newItem),
      );

      if (existingProduct) {
        return state.map((item) =>
          getCartItemKey(item) === getCartItemKey(newItem)
            ? {
                ...item,
                quantity: Math.min(item.stock, item.quantity + newQuantity),
              }
            : item,
        );
      }

      return [
        ...state,
        {
          ...newItem,
          quantity: Math.min(newItem.stock, newQuantity),
        },
      ];
    }

    case "INCREASE_QUANTITY":
      return state.map((item) =>
        getCartItemKey(item) === action.payload
          ? {
              ...item,
              quantity: Math.min(item.stock, item.quantity + 1),
            }
          : item,
      );

    case "DECREASE_QUANTITY":
      return state.map((item) =>
        getCartItemKey(item) === action.payload
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1),
            }
          : item,
      );

    case "REMOVE_FROM_CART":
      return state.filter((item) => getCartItemKey(item) !== action.payload);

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
  const navigate = useNavigate();

  // =====================================
  // TOAST STATE
  // =====================================

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  function showToast(message, type = "success") {
    clearTimeout(toastTimerRef.current);

    setToast({
      message,
      type,
      id: Date.now(),
    });

    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  }

  // CLEAR TOAST TIMER WHEN APP UNMOUNTS

  useEffect(() => {
    return () => {
      clearTimeout(toastTimerRef.current);
    };
  }, []);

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
  // ADD TO CART ANIMATION
  // =====================================

  function handleAddToCart(product, imageElement) {
    const cartIcon = cartIconRef.current;

    const audio = new Audio("1696.mp3");
    audio.volume = 0.5;

    audio.play().catch(() => {});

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

      // CART BOUNCE

      cartIcon.classList.remove("cart-bounce");

      void cartIcon.offsetWidth;

      cartIcon.classList.add("cart-bounce");

      setTimeout(() => {
        cartIcon.classList.remove("cart-bounce");
      }, 500);
    }

    // ADD PRODUCT

    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });

    showToast(`${product.name} added to cart`, "success");
  }

  // =====================================
  // TOGGLE WISHLIST
  // =====================================

  function handleToggleWishlist(product) {
    const isFavorite = wishlist.some((item) => item.id === product.id);

    wishlistDispatch({
      type: "TOGGLE_WISHLIST",
      payload: product,
    });

    if (isFavorite) {
      showToast("Removed from wishlist", "warning");
    } else {
      showToast("Added to wishlist", "success");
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
    navigate("/");

    showToast("Your order has been placed successfully!", "success");
  }

  // =====================================
  // TOTAL PRICE
  // =====================================

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // =====================================
  // TOTAL CART ITEMS
  // =====================================

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  // =====================================
  // RETURN
  // =====================================

  return (
    <>
      <Intro />

      {/* TOAST NOTIFICATION */}

      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => {
            clearTimeout(toastTimerRef.current);
            setToast(null);
          }}
        />
      )}

      <Navbar
        cart={cart}
        onCartClick={() => setIsCartOpen(true)}
        onOrdersClick={() => setIsOrdersOpen(true)}
        search={search}
        setSearch={setSearch}
        cartIconRef={cartIconRef}
      />

      <CustomerSupport />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              onAddToCart={handleAddToCart}
              search={search}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              key={window.location.pathname}
              onAddToCart={handleAddToCart}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
            />
          }
        />
      </Routes>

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
        <div className="cart-header">
          <h2>Shopping Cart ({totalCartItems})</h2>

          <button
            type="button"
            className="clear-cart-button"
            onClick={() => {
              if (cart.length === 0) {
                showToast("Your cart is already empty", "warning");
                return;
              }

              if (window.confirm("Are you sure you want to clear your cart?")) {
                dispatch({
                  type: "CLEAR_CART",
                });

                showToast("Cart cleared successfully", "success");
              }
            }}
          >
            <i className="fa-solid fa-broom"></i>
          </button>

          <button
            type="button"
            className="cart-close"
            onClick={() => setIsCartOpen(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* EMPTY CART */}

        {cart.length === 0 ? (
          <p className="cart-empty">Your shopping cart is empty.</p>
        ) : (
          <>
            {/* CART ITEMS */}

            <div
              className="cart-list"
              key={cart
                .map((item) => `${getCartItemKey(item)}-${item.quantity}`)
                .join("-")}
            >
              {cart.map((item) => (
                <div className="cart-item" key={getCartItemKey(item)}>
                  {/* PRODUCT INFO */}

                  <div className="cart-item-main">
                    <img
                      className="cart-item-image"
                      src={item.selectedColor?.images?.[0] || item.image}
                      alt={item.name}
                    />

                    <div className="cart-item-info">
                      <h3>{item.name}</h3>

                      <p>
                        EGP {item.price.toLocaleString("en-US")} x{" "}
                        {item.quantity}
                      </p>

                      {item.selectedColor && (
                        <p>Color: {item.selectedColor.name}</p>
                      )}

                      {item.selectedSize && <p>Size: {item.selectedSize}</p>}
                    </div>
                  </div>

                  {/* CART ACTIONS */}

                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          dispatch({
                            type: "DECREASE_QUANTITY",
                            payload: getCartItemKey(item),
                          })
                        }
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        disabled={item.quantity >= item.stock}
                        onClick={() =>
                          dispatch({
                            type: "INCREASE_QUANTITY",
                            payload: getCartItemKey(item),
                          })
                        }
                      >
                        +
                      </button>
                    </div>

                    {/* REMOVE ITEM */}

                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => {
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: getCartItemKey(item),
                        });

                        showToast(`${item.name} removed from cart`, "warning");
                      }}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* CART FOOTER */}

            <div className="cart-footer">
              <h3>Total: EGP {totalPrice.toLocaleString("en-US")}</h3>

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

      <Footer />
    </>
  );
}

export default App;
