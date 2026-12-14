
import { useState } from "react";

function Checkout({ cart, totalPrice, onClose, onConfirm }) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [governorate, setGovernorate] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const order = {
      id: Date.now(),

      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        governorate: governorate.trim(),
        city: city.trim(),
        address: address.trim(),
        notes: notes.trim(),
      },

      products: cart,

      totalPrice,

      paymentMethod: "Cash On Delivery",

      status: "Pending",

      createdAt: new Date().toISOString(),
    };

    onConfirm(order);
  }

  return (
    <div className="checkout-overlay">
      <div className="checkout-container">
        <div className="checkout-header">
          <div>
            <span>VELOUR / CHECKOUT</span>
            <h1>Complete Your Order</h1>
          </div>

          <button type="button" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Customer Information</h2>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01xxxxxxxxx"
                  pattern="01[0-9]{9}"
                  title="Enter a valid Egyptian mobile number"
                  autoComplete="tel"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <h2>Shipping Address</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Governorate</label>
                <input
                  type="text"
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  placeholder="Alexandria"
                  autoComplete="address-level1"
                  required
                />
              </div>

              <div className="form-group">
                <label>City / Area</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter your city"
                  autoComplete="address-level2"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Full Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street, building, apartment..."
                autoComplete="street-address"
                required
              />
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional notes..."
              />
            </div>

            <h2>Payment Method</h2>

            <div className="payment-option">
              <i className="fa-solid fa-money-bill-wave"></i>
              <span>Cash On Delivery</span>
              <i className="fa-solid fa-circle-check"></i>
            </div>

            <button
              className="place-order-button"
              type="submit"
              disabled={cart.length === 0}
            >
              PLACE ORDER
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </form>

          <div className="order-summary">
            <h2>Order Summary ({cart.length})</h2>

            <div className="summary-products">
              {cart.map((item) => (
                <div
                  className="summary-item"
                  key={`${item.id}-${item.selectedColor?.name || "default"}-${item.selectedSize || "default"}`}
                >
                  <img
                    src={item.selectedColor?.images?.[0] || item.image}
                    alt={item.name}
                  />

                  <div>
                    <h3>{item.name}</h3>

                    {item.selectedColor && (
                      <p>Color: {item.selectedColor.name}</p>
                    )}

                    {item.selectedSize && (
                      <p>Size: {item.selectedSize}</p>
                    )}

                    <p>Quantity: {item.quantity}</p>

                    <span>
                      {(item.price * item.quantity).toLocaleString("en-EG")} EGP
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-total">
              <div>
                <span>Subtotal</span>
                <span>{totalPrice.toLocaleString("en-EG")} EGP</span>
              </div>

              <div>
                <span>Shipping</span>
                <span>Calculated later</span>
              </div>

              <div className="final-total">
                <strong>Total</strong>
                <strong>{totalPrice.toLocaleString("en-EG")} EGP</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
