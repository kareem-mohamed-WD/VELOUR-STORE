import { useState } from "react";

function Checkout({ cart, totalPrice, onClose, onConfirm }) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    governorate: "",
    city: "",
    address: "",
    notes: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    onClose(false);
    onConfirm(formData);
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
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="01xxxxxxxxx"
                  pattern="01[0-9]{9}"
                  title="Enter a valid Egyptian mobile number"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                />
              </div>
            </div>

            <h2>Shipping Address</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Governorate</label>
                <input
                  type="text"
                  name="governorate"
                  value={formData.governorate}
                  onChange={handleChange}
                  placeholder="Alexandria"
                  required
                />
              </div>

              <div className="form-group">
                <label>City / Area</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Full Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street, building, apartment..."
                required
              />
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Optional notes..."
              />
            </div>

            <h2>Payment Method</h2>

            <div className="payment-option">
              <i className="fa-solid fa-money-bill-wave"></i>
              <span>Cash On Delivery</span>
              <i className="fa-solid fa-circle-check"></i>
            </div>

            <button className="place-order-button" type="submit">
              CONFIRM ORDER
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </form>

          <div className="order-summary">
            <h2>Order Summary</h2>

            <div className="summary-products">
              {cart.map((item) => (
                <div className="summary-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                    <span>${item.price * item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-total">
              <div>
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <div>
                <span>Shipping</span>
                <span>Calculated later</span>
              </div>

              <div className="final-total">
                <strong>Total</strong>
                <strong>${totalPrice.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
