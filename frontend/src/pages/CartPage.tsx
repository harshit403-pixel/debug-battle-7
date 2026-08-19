import { useEffect, useState } from "react";
import { addItemToCart, getCart, placeOrder } from "../api";
import type { Cart } from "../api";
import { Link, useNavigate } from "react-router";
import { getApiErrorMessage } from "../api/errors";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null); const [message, setMessage] = useState(""); const navigate=useNavigate();
  const load = async () => { try { setCart((await getCart()).data); } catch { setMessage("Could not load cart."); } };
  useEffect(()=>{void load();},[]);
  if (!cart) return <div className="center-screen">Loading cart…</div>;
  const total=cart.items.reduce((sum,i)=>sum+i.product.price*i.quantity,0);
  const order=async()=>{try{await placeOrder();setMessage("Order placed.");await load();navigate("/orders");}catch(e:any){setMessage(getApiErrorMessage(e, "Could not place order."));}};
  return <section>
    <div className="section-head"><div><span className="eyebrow">Your bag</span><h1>Cart</h1></div><Link to="/" className="button ghost">Continue shopping</Link></div>
    {cart.items.length ? <div className="cart-list">{cart.items.map(i=><div className="cart-row" key={i.product._id}>
      <div className="mini-image">{i.product.category.slice(0,1)}</div><div className="grow"><strong>{i.product.name}</strong><span className="muted">{i.quantity} × ₹{i.product.price.toFixed(2)}</span></div><strong>₹{(i.quantity*i.product.price).toFixed(2)}</strong>
    </div>)}</div> : <div className="empty">Your cart is empty.</div>}
    <div className="summary"><span>Total</span><strong>₹{total.toFixed(2)}</strong></div>
    {message&&<p className="success">{message}</p>}
    <button className="button" disabled={!cart.items.length} onClick={()=>void order()}>Place order</button>
  </section>;
}
