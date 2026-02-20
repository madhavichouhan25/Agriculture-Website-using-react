import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { 
  collection, addDoc, getDocs, deleteDoc, doc, updateDoc 
} from "firebase/firestore";

function Admin() {
  const [activeTab, setActiveTab] = useState("products");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // States
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("seeds");
  const [type, setType] = useState("");
  const [imgUrl, setImgUrl] = useState(""); 
  const [badge, setBadge] = useState(""); // ✅ Wapas add kiya
  const [products, setProducts] = useState([]); 
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    fetchData();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchData = async () => {
    try {
      const prodSnap = await getDocs(collection(db, "agriculture_products"));
      setProducts(prodSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      const userSnap = await getDocs(collection(db, "users"));
      setUsers(userSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      const orderSnap = await getDocs(collection(db, "orders"));
      setOrders(orderSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) { console.error(error); }
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    // ✅ Yahan badge aur type ko include kiya hai
    const productData = { 
      name, 
      price: Number(price), 
      category, 
      type, 
      img: imgUrl, 
      badge, 
      lastUpdated: new Date() 
    };

    try {
      if (isEditing) {
        await updateDoc(doc(db, "agriculture_products", editId), productData);
        alert("Product Updated! ✨");
      } else {
        await addDoc(collection(db, "agriculture_products"), { ...productData, dateAdded: new Date() });
        alert("Product Added! ✅");
      }
      resetProductForm(); 
      fetchData();
    } catch (err) { alert(err.message); }
  };

  const resetProductForm = () => {
    setIsEditing(false); setEditId(null);
    setName(""); setPrice(""); setType(""); setImgUrl(""); setBadge("");
  };

  const handleEditProductClick = (item) => {
    setIsEditing(true); 
    setEditId(item.id);
    setName(item.name); 
    setPrice(item.price); 
    setCategory(item.category);
    setType(item.type || ""); 
    setImgUrl(item.img); 
    setBadge(item.badge || ""); 
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const styles = {
    container: { minHeight: "100vh", padding: isMobile ? "20px 10px" : "50px 20px", backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://plus.unsplash.com/premium_photo-1661963248027-3da17337e464?w=1200')`, backgroundSize: "cover", backgroundAttachment: "fixed", fontFamily: "'Poppins', sans-serif" },
    glassCard: { background: "rgba(255, 255, 255, 0.95)", borderRadius: "20px", padding: isMobile ? "20px" : "40px", maxWidth: "1000px", margin: "auto", boxShadow: "0 20px 50px rgba(0,0,0,0.2)" },
    tabContainer: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginBottom: "30px" },
    tabBtn: (active) => ({ flex: isMobile ? "1 1 45%" : "none", padding: "12px 20px", cursor: "pointer", border: "none", borderRadius: "10px", background: active ? "#1b5e20" : "#eee", color: active ? "white" : "#333", fontWeight: "bold", fontSize: "14px" }),
    grid: { display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "15px" },
    input: { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", marginBottom: "10px", boxSizing: "border-box" },
    label: { display: "block", marginBottom: "5px", fontSize: "12px", fontWeight: "bold", color: "#1b5e20" },
    badgeStyle: { background: "#e8f5e9", color: "#2e7d32", padding: "2px 8px", borderRadius: "5px", fontSize: "10px", fontWeight: "bold", marginLeft: "10px" }
  };

  return (
    <div style={styles.container}>
      <div style={styles.glassCard}>
        <h2 style={{ textAlign: "center", color: "#1b5e20", marginBottom: "20px" }}>🌾 Admin Dashboard</h2>
        
        <div style={styles.tabContainer}>
          <button style={styles.tabBtn(activeTab === "products")} onClick={() => setActiveTab("products")}>Inventory</button>
          <button style={styles.tabBtn(activeTab === "users")} onClick={() => setActiveTab("users")}>Farmers</button>
          <button style={styles.tabBtn(activeTab === "orders")} onClick={() => setActiveTab("orders")}>Orders</button>
        </div>

        {activeTab === "products" && (
          <div>
            <form onSubmit={handleSubmitProduct}>
              <div style={styles.grid}>
                <div style={{ gridColumn: isMobile ? "auto" : "span 2" }}>
                  <label style={styles.label}>PRODUCT NAME</label>
                  <input style={styles.input} value={name} onChange={(e)=>setName(e.target.value)} placeholder="e.g. Organic Wheat" required />
                </div>
                
                <div>
                  <label style={styles.label}>PRICE (₹)</label>
                  <input style={styles.input} type="number" value={price} onChange={(e)=>setPrice(e.target.value)} required />
                </div>

                <div>
                  <label style={styles.label}>OFFER BADGE (e.g. 20% OFF)</label>
                  <input style={styles.input} value={badge} onChange={(e)=>setBadge(e.target.value)} placeholder="Keep empty if no offer" />
                </div>

                <div>
                  <label style={styles.label}>CATEGORY</label>
                  <select style={styles.input} value={category} onChange={(e)=>setCategory(e.target.value)}>
                    <option value="seeds">Seeds</option>
                    <option value="fertilizers">Fertilizers</option>
                    <option value="tools">Tools</option>
                    <option value="plants">Plants</option>
                  </select>
                </div>

                <div>
                  <label style={styles.label}>PRODUCT TYPE (e.g. Hybrid, Desi)</label>
                  <input style={styles.input} value={type} onChange={(e)=>setType(e.target.value)} placeholder="Type of product" />
                </div>

                <div style={{ gridColumn: isMobile ? "auto" : "span 2" }}>
                  <label style={styles.label}>IMAGE URL</label>
                  <input style={styles.input} value={imgUrl} onChange={(e)=>setImgUrl(e.target.value)} required />
                </div>

                <button type="submit" style={{ gridColumn: isMobile ? "auto" : "span 2", padding: "15px", background: "#1b5e20", color: "white", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", fontSize: "16px" }}>
                  {isEditing ? "Update Product" : "Add Product"}
                </button>
                {isEditing && <button type="button" onClick={resetProductForm} style={{ gridColumn: isMobile ? "auto" : "span 2", padding: "10px", background: "#666", color: "white", border: "none", borderRadius: "10px" }}>Cancel Edit</button>}
              </div>
            </form>

            <div style={{ marginTop: "30px" }}>
              <h3>Current Inventory</h3>
              {products.map(item => (
                <div key={item.id} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", background: "#fff", padding: "10px", borderRadius: "12px", marginBottom: "10px", border: "1px solid #eee" }}>
                  <img src={item.img} style={{ width: "50px", height: "50px", borderRadius: "8px", objectFit: "cover" }} alt="" />
                  <div style={{ flex: 1, marginLeft: "15px", minWidth: "150px" }}>
                    <div style={{display: 'flex', alignItems: 'center'}}>
                      <b style={{fontSize: '14px'}}>{item.name}</b> 
                      {item.badge && <span style={styles.badgeStyle}>{item.badge}</span>}
                    </div>
                    <small>₹{item.price} | {item.category} {item.type && `(${item.type})`}</small>
                  </div>
                  <div style={{display: 'flex', gap: '10px'}}>
                    <button onClick={() => handleEditProductClick(item)} style={{ color: "green", background: "none", border: "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>Edit</button>
                    <button onClick={async () => { if(window.confirm("Delete?")) { await deleteDoc(doc(db, "agriculture_products", item.id)); fetchData(); }}} style={{ color: "red", background: "none", border: "none", cursor: "pointer", fontSize: "13px" }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Farmer & Order Table code remains same as previous (responsive table wrappers) */}
        {activeTab === "users" && (
           <div style={{ overflowX: "auto" }}>
             <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px" }}>
               <thead>
                 <tr><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Farmer Name</th><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Mobile</th><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Location</th><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Action</th></tr>
               </thead>
               <tbody>
                 {users.map(u => (
                   <tr key={u.id}>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{u.fullName}</td>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{u.mobile || u.number || "N/A"}</td>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{u.location}</td>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                       <button onClick={async ()=>{if(window.confirm("Remove user?")){await deleteDoc(doc(db, "users", u.id)); fetchData();}}} style={{color: 'red', border: 'none', background: 'none', cursor: 'pointer'}}>Delete</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}

        {activeTab === "orders" && (
           <div style={{ overflowX: "auto" }}>
             <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "500px" }}>
               <thead>
                 <tr><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Customer</th><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Total</th><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Status</th><th style={{ textAlign: "left", padding: "12px", borderBottom: "2px solid #1b5e20" }}>Action</th></tr>
               </thead>
               <tbody>
                 {orders.map(o => (
                   <tr key={o.id}>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{o.userEmail}</td>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>₹{o.totalAmount}</td>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}><span style={{color: o.status === 'Delivered' ? 'green' : 'orange', fontWeight: 'bold'}}>{o.status}</span></td>
                     <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                       <select value={o.status} onChange={async (e)=>{await updateDoc(doc(db, "orders", o.id), {status: e.target.value}); fetchData();}}>
                         <option value="Pending">Pending</option>
                         <option value="Shipped">Shipped</option>
                         <option value="Delivered">Delivered</option>
                       </select>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}
      </div>
    </div>
  );
}

export default Admin;