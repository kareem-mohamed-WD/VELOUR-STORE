import { useState } from "react";
function MyOrders({ orders, onClose }) {
  const [search, setSearch] = useState("");
  const filteredOrders = orders.filter(
    (order) =>
      order.customer.fullName.toLowerCase().includes(search.toLowerCase()) ||
      String(order.id).includes(search),
  );
  return (
    <div className="orders-overlay">
      <div className="orders-container">
        <div className="orders-header">
          <h1>My Orders</h1>
          <div className="orders-search">
            <i className="fa-solid fa-magnifying-glass"></i>

            <input
              type="text"
              placeholder="Search by order number or customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {orders.length === 0 ? (
          <p>You haven't placed any orders yet.</p>
        ) : (
          filteredOrders.map((order) => (
            <div className="order-card" key={order.id}>
              <h2>Order #{order.id}</h2>

              <p>Customer: {order.customer.fullName}</p>

              <p>Phone: {order.customer.phone}</p>

              <p>Status: {order.status}</p>

              <h3>Products</h3>

              {order.products.map((product) => (
                <div key={product.id}>
                  <span>{product.name}</span>
                  <span> × {product.quantity}</span>
                  <span>${product.price * product.quantity}</span>
                </div>
              ))}

              <h3>Total: ${order.totalPrice.toFixed(2)}</h3>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyOrders;
