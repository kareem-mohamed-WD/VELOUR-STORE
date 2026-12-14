
import { useState } from "react";

function MyOrders({ orders, onClose }) {
  const [search, setSearch] = useState("");

  const filteredOrders = orders.filter((order) => {
    const customerName = order.customer?.fullName || "";

    return (
      customerName.toLowerCase().includes(search.toLowerCase()) ||
      String(order.id).includes(search)
    );
  });

  function formatDate(date) {
    return new Date(date).toLocaleString("en-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="orders-overlay">
      <div className="orders-container">

        {/* Header */}
        <div className="orders-header">
          <div>
            <span>VELOUR / ACCOUNT</span>
            <h1>My Orders</h1>
          </div>

          <div className="orders-search">
            <i className="fa-solid fa-magnifying-glass"></i>

            <input
              type="text"
              placeholder="Search by order number or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button type="button" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Orders */}
        {orders.length === 0 ? (
          <div className="empty-orders">
            <i className="fa-solid fa-box-open"></i>
            <h2>No Orders Yet</h2>
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="empty-orders">
            <i className="fa-solid fa-magnifying-glass"></i>
            <h2>No Results Found</h2>
            <p>Try searching with another order number or name.</p>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map((order) => (
              <div className="order-card" key={order.id}>

                {/* Order Header */}
                <div className="order-card-header">
                  <div>
                    <span>ORDER NUMBER</span>
                    <h2>#{order.id}</h2>
                  </div>

                  <span
                    className={`order-status ${String(
                      order.status || "Pending",
                    ).toLowerCase()}`}
                  >
                    {order.status || "Pending"}
                  </span>
                </div>

                {/* Order Date */}
                <p className="order-date">
                  <i className="fa-regular fa-calendar"></i>
                  {formatDate(order.createdAt)}
                </p>

                {/* Customer Information */}
                <div className="order-customer-info">
                  <h3>Customer Information</h3>

                  <p>
                    <strong>Name:</strong>{" "}
                    {order.customer?.fullName || "N/A"}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {order.customer?.phone || "N/A"}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {[
                      order.customer?.governorate,
                      order.customer?.city,
                      order.customer?.address,
                    ]
                      .filter(Boolean)
                      .join(", ") || "N/A"}
                  </p>
                </div>

                {/* Products */}
                <div className="order-products">
                  <h3>Products</h3>

                  {order.products.map((product) => (
                    <div
                      className="order-product-item"
                      key={`${product.id}-${product.selectedColor?.name || "default"}-${product.selectedSize || "default"}`}
                    >
                      <img
                        src={
                          product.selectedColor?.images?.[0] ||
                          product.image
                        }
                        alt={product.name}
                      />

                      <div className="order-product-info">
                        <h4>{product.name}</h4>

                        {product.selectedColor && (
                          <p>
                            Color: {product.selectedColor.name}
                          </p>
                        )}

                        {product.selectedSize && (
                          <p>Size: {product.selectedSize}</p>
                        )}

                        <p>Quantity: {product.quantity}</p>

                        <strong>
                          {(product.price * product.quantity).toLocaleString(
                            "en-EG",
                          )}{" "}
                          EGP
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Payment */}
                <div className="order-payment">
                  <span>
                    <i className="fa-solid fa-money-bill-wave"></i>
                    {order.paymentMethod || "Cash On Delivery"}
                  </span>

                  <div className="order-total">
                    <span>Total Amount</span>
                    <strong>
                      {(order.totalPrice || 0).toLocaleString("en-EG")} EGP
                    </strong>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
