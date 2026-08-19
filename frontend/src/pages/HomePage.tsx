import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getProducts } from "../api";
import type { Product } from "../api";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const response = await getProducts({ search: search || undefined, category: category || undefined });
      setProducts(response.data);
    } catch { setError("Could not load products."); }
  };

  useEffect(() => { void load(); }, []);

  return <div>
    <section className="hero">
      <div>
        <span className="eyebrow">OpenAPI-powered storefront</span>
        <h1>Good products.<br/><em>Zero clutter.</em></h1>
        <p>Every storefront action below talks to the generated TypeScript client.</p>
      </div>
      <div className="hero-stat"><strong>{products.length}</strong><span>products</span></div>
    </section>
    <div className="toolbar">
      <input placeholder="Search products…" value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==="Enter"&&void load()} />
      <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} onKeyDown={e=>e.key==="Enter"&&void load()} />
      <button className="button" onClick={()=>void load()}>Search</button>
    </div>
    {error && <div className="error">{error}</div>}
    <section className="product-grid">
      {products.map(p=><Link to={`/products/${p._id}`} className="product-card" key={p._id}>
        <div className="product-image">{p.imageUrl ? <img src={p.imageUrl} alt="" /> : <span>{p.category.slice(0,1).toUpperCase()}</span>}</div>
        <div className="product-info"><span className="category">{p.category}</span><h3>{p.name}</h3><strong>₹{p.price.toFixed(2)}</strong><span className="stock">{p.stock} in stock</span></div>
      </Link>)}
    </section>
    {!products.length && <div className="empty">No products found.</div>}
  </div>;
}
