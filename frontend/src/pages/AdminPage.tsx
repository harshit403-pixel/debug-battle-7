import { FormEvent, useEffect, useState } from "react";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../api";
import type { CreateProductRequest, Product } from "../api";
import { getApiErrorMessage } from "../api/errors";

const empty: CreateProductRequest={name:"",description:"",price:0,category:"",stock:0,imageUrl:""};

export default function AdminPage(){
  const [products,setProducts]=useState<Product[]>([]); const [form,setForm]=useState(empty); const [editing,setEditing]=useState<string|null>(null); const [message,setMessage]=useState("");
  const load=async()=>setProducts((await getProducts()).data);
  useEffect(()=>{void load();},[]);
  const submit=async(e:FormEvent)=>{e.preventDefault();setMessage("");try{if(editing)await updateProduct(editing,form);else await createProduct(form);setForm(empty);setEditing(null);await load();setMessage(editing?"Product updated.":"Product created.");}catch(e:any){setMessage(getApiErrorMessage(e, "Admin action failed."));}};
  const edit=(p:Product)=>{setEditing(p._id);setForm({name:p.name,description:p.description,price:p.price,category:p.category,stock:p.stock,imageUrl:p.imageUrl});};
  const remove=async(id:string)=>{try{await deleteProduct(id);await load();}catch(e:any){setMessage(getApiErrorMessage(e, "Delete failed."));}};
  return <section><div className="section-head"><div><span className="eyebrow">Admin</span><h1>Catalog</h1></div></div>
    <form className="admin-form" onSubmit={submit}>
      <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
      <input required placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/>
      <input required type="number" min="0" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:Number(e.target.value)})}/>
      <input type="number" min="0" placeholder="Stock" value={form.stock??0} onChange={e=>setForm({...form,stock:Number(e.target.value)})}/>
      <input placeholder="Image URL" value={form.imageUrl??""} onChange={e=>setForm({...form,imageUrl:e.target.value})}/>
      <textarea placeholder="Description" value={form.description??""} onChange={e=>setForm({...form,description:e.target.value})}/>
      <div className="row"><button className="button">{editing?"Update product":"Create product"}</button>{editing&&<button type="button" className="button ghost" onClick={()=>{setEditing(null);setForm(empty)}}>Cancel</button>}</div>
    </form>
    {message&&<p className="success">{message}</p>}
    <div className="admin-list">{products.map(p=><div className="admin-row" key={p._id}><div className="grow"><strong>{p.name}</strong><span className="muted">{p.category} · ₹{p.price}</span></div><button className="ghost" onClick={()=>edit(p)}>Edit</button><button className="danger" onClick={()=>void remove(p._id)}>Delete</button></div>)}</div>
  </section>;
}
