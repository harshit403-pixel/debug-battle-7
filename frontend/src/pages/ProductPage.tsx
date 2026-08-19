import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { addItemToCart, getProductById } from "../api";
import type { Product } from "../api";
import { getApiErrorMessage } from "../api/errors";

export default function ProductPage() {
  const { id = "" } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  useEffect(() => { void getProductById(id).then(r=>setProduct(r.data)).catch(()=>setMessage("Product not found.")); }, [id]);

  if (!product) return <div className="center-screen">{message || "Loading…"}</div>;

  const add = async () => {
    try { await addItemToCart({ productId: product._id, quantity }); setMessage("Added to cart."); }
    catch (e:any) { setMessage(getApiErrorMessage(e, "Please sign in to add items.")); }
  };

  return <div className="detail">
    <Link to="/" className="back">← Back to shop</Link>
    <div className="detail-grid">
      <div className="detail-image">{product.imageUrl ? <img src={product.imageUrl} alt="" /> : product.category}</div>
      <div>
        <span className="category">{product.category}</span><h1>{product.name}</h1>
        <p className="price">₹{product.price.toFixed(2)}</p>
        <p className="muted">{product.description || "No description provided."}</p>
        <div className="row">
          <input className="qty" type="number" min={1} max={product.stock} value={quantity} onChange={e=>setQuantity(Math.max(1, Number(e.target.value)))} />
          <button className="button" disabled={!product.stock} onClick={()=>void add()}>{product.stock ? "Add to cart" : "Out of stock"}</button>
        </div>
        {message && <p className="success">{message}</p>}
      </div>
    </div>
  </div>;
}
