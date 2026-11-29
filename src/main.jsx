import React,{useState} from "react";
import {createRoot} from "react-dom/client";
import "./style.css";

const empty={invoice:"",date:new Date().toISOString().slice(0,10),customer:"",gstin:"",address:"",vehicle:"",items:[{name:"",hsn:"",qty:1,rate:0,gst:18}]};

function App(){
 const [mode,setMode]=useState("home"),[bill,setBill]=useState(empty),[saved,setSaved]=useState([]);
 const update=(k,v)=>setBill({...bill,[k]:v});
 const itemUpdate=(i,k,v)=>{const a=[...bill.items];a[i]={...a[i],[k]:v};setBill({...bill,items:a})};
 const addItem=()=>setBill({...bill,items:[...bill.items,{name:"",hsn:"",qty:1,rate:0,gst:18}]});
 const total=bill.items.reduce((s,x)=>s+(Number(x.qty)||0)*(Number(x.rate)||0),0);
 const tax=bill.items.reduce((s,x)=>s+(Number(x.qty)||0)*(Number(x.rate)||0)*(Number(x.gst)||0)/100,0);
 const save=()=>{setSaved([{...bill,id:Date.now()},...saved]);alert("Bill save ho gaya");};
 const print=()=>window.print();

 if(mode==="home") return <div className="app"><header><div className="logo">FB</div><div><h1>Friends Bill</h1><small>Simple billing for family</small></div></header>
 <main><h2>Aaj kya banana hai?</h2><div className="cards">
  <button className="card normal" onClick={()=>{setBill(empty);setMode("bill")}}><b>🧾 Normal Bill</b><span>Bill banaye, print/PDF kare</span></button>
  <button className="card eway" onClick={()=>{setBill(empty);setMode("eway")}}><b>🚚 E-Way Bill</b><span>E-Way Bill ke liye details bhare</span></button>
 </div><div className="quick">
 <button onClick={()=>setMode("saved")}>📋 Saved Bills ({saved.length})</button>
 <button onClick={()=>alert("Parties module next step me add hoga")}>👥 Parties</button>
 <button onClick={()=>alert("Products module next step me add hoga")}>📦 Products</button>
 <button onClick={()=>alert("Vehicles module next step me add hoga")}>🚛 Vehicles</button>
 </div></main></div>;

 if(mode==="saved") return <div className="app"><header><button className="back" onClick={()=>setMode("home")}>←</button><h1>Saved Bills</h1></header><main>{saved.length===0?<p className="empty">Abhi koi bill save nahi hai.</p>:saved.map(x=><div className="saved" key={x.id}><b>{x.invoice||"Without Invoice"}</b><span>{x.customer||"Customer"} · ₹{(total).toFixed(2)}</span><button onClick={()=>{setBill(x);setMode("bill")}}>Open</button></div>)}</main></div>;

 return <div className="app"><header><button className="back" onClick={()=>setMode("home")}>←</button><div><h1>{mode==="bill"?"Normal Bill":"E-Way Bill"}</h1><small>{mode==="bill"?"Without E-Way Bill bhi bana sakte hain":"E-Way Bill data entry"}</small></div></header>
 <main className="form">
 <section><h3>Bill Details</h3><div className="grid"><label>Invoice No.<input value={bill.invoice} onChange={e=>update("invoice",e.target.value)}/></label><label>Date<input type="date" value={bill.date} onChange={e=>update("date",e.target.value)}/></label></div></section>
 <section><h3>Customer / Party</h3><label>Name<input value={bill.customer} onChange={e=>update("customer",e.target.value)} placeholder="Customer name"/></label>
 <label>GSTIN<input value={bill.gstin} onChange={e=>update("gstin",e.target.value)} placeholder="GSTIN (optional)"/></label>
 <label>Address<textarea value={bill.address} onChange={e=>update("address",e.target.value)}/></label></section>
 <section><h3>Items</h3>{bill.items.map((x,i)=><div className="item" key={i}><input placeholder="Item name" value={x.name} onChange={e=>itemUpdate(i,"name",e.target.value)}/><input placeholder="HSN" value={x.hsn} onChange={e=>itemUpdate(i,"hsn",e.target.value)}/><input type="number" placeholder="Qty" value={x.qty} onChange={e=>itemUpdate(i,"qty",e.target.value)}/><input type="number" placeholder="Rate" value={x.rate} onChange={e=>itemUpdate(i,"rate",e.target.value)}/><select value={x.gst} onChange={e=>itemUpdate(i,"gst",e.target.value)}><option>0</option><option>5</option><option>12</option><option>18</option><option>28</option></select></div>)}<button className="add" onClick={addItem}>+ Add Item</button></section>
 {mode==="eway"&&<section><h3>🚚 Transport Details</h3><label>Vehicle No.<input value={bill.vehicle} onChange={e=>update("vehicle",e.target.value)} placeholder="CG 07 AB 1234"/></label><p className="note">API integration baad me backend ke through connect ki jayegi. Abhi form/data flow ready hai.</p></section>}
 <section className="summary"><div>Taxable Value <b>₹{total.toFixed(2)}</b></div><div>GST <b>₹{tax.toFixed(2)}</b></div><div className="grand">Total <b>₹{(total+tax).toFixed(2)}</b></div></section>
 <div className="actions"><button onClick={save}>💾 Save</button><button onClick={print}>🖨️ Print / PDF</button>{mode==="bill"&&<button className="primary" onClick={()=>setMode("eway")}>🚚 Create E-Way Bill from this Bill</button>}{mode==="eway"&&<button className="primary" onClick={()=>alert("E-Way Bill API abhi connect nahi hai. Backend/API credentials ke baad yahan Generate hoga.")}>Generate E-Way Bill</button>}</div>
 </main></div>
}
createRoot(document.getElementById("root")).render(<App/>);
