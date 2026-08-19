import { useEffect, useState } from "react";
import { getOrderHistory } from "../api";
import type { Order } from "../api";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    void getOrderHistory()
      .then((response) => {
        setOrders(response.data);
        setError("");
      })
      .catch((requestError: any) => {
        setError(
          requestError?.response?.data?.message ??
            requestError?.body?.message ??
            "Could not load orders."
        );
      });
  }, []);

  return (
    <section>
      <div className="section-head">
        <div>
          <span className="eyebrow">Purchase history</span>
          <h1>Orders</h1>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {orders.length ? (
        <div className="orders">
          {orders.map((order) => (
            <article className="order-card" key={order._id}>
              <div>
                <strong>Order #{order._id.slice(-8)}</strong>
                <span className="muted">
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : "Date unavailable"}
                </span>
              </div>
              <span className="pill">{order.status}</span>
              <strong>₹{order.totalAmount.toFixed(2)}</strong>
            </article>
          ))}
        </div>
      ) : !error ? (
        <div className="empty">No orders yet.</div>
      ) : null}
    </section>
  );
}
