import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// FIREBASE
import { auth, db } from "../firebase";
import { doc, onSnapshot, updateDoc, collection, addDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Monitor Authentication & Sync Cart
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const cartRef = doc(db, "carts", currentUser.uid);
        const unsubscribeCart = onSnapshot(cartRef, (docSnap) => {
          if (docSnap.exists()) {
            setCartItems(docSnap.data().items || []);
          } else {
            setCartItems([]);
          }
          setLoading(false);
        });
        return () => unsubscribeCart();
      } else {
        setUser(null);
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const grandTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const increaseQty = async (productId) => {
    if (!user) return;
    const cartRef = doc(db, "carts", user.uid);
    const updatedItems = cartItems.map(item =>
      item.id === productId ? { ...item, qty: item.qty + 1 } : item
    );
    try { await updateDoc(cartRef, { items: updatedItems }); } 
    catch (error) { console.error("Error:", error); }
  };

  const decreaseQty = async (productId) => {
    if (!user) return;
    const cartRef = doc(db, "carts", user.uid);
    const updatedItems = cartItems
      .map(item => item.id === productId ? { ...item, qty: item.qty - 1 } : item)
      .filter(item => item.qty > 0);
    try { await updateDoc(cartRef, { items: updatedItems }); } 
    catch (error) { console.error("Error:", error); }
  };

  const removeItem = async (productId) => {
    if (!user) return;
    const cartRef = doc(db, "carts", user.uid);
    const updatedItems = cartItems.filter(item => item.id !== productId);
    try { await updateDoc(cartRef, { items: updatedItems }); } 
    catch (error) { console.error("Error:", error); }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) { alert("Your cart is empty!"); return; }
    try {
      const orderData = {
        userId: user.uid,
        userEmail: user.email,
        items: cartItems,
        totalAmount: grandTotal,
        status: "Pending",
        createdAt: new Date().toISOString(),
      };
      await addDoc(collection(db, "orders"), orderData);
      await updateDoc(doc(db, "carts", user.uid), { items: [] });
      alert("Order Placed Successfully 🌾");
      navigate("/product");
    } catch (error) { alert("Checkout failed"); }
  };

  // --- RESPONSIVE STYLES ---
  const styles = {
    section: {
      minHeight: "100vh",
      padding: "20px 10px",
      background: "#f1f8f4",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: "'Poppins', sans-serif"
    },
    card: {
      background: "white",
      borderRadius: "15px",
      width: "100%",
      maxWidth: "800px",
      padding: "20px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px"
    },
    itemCard: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "15px 0",
      borderBottom: "1px solid #eee",
      gap: "10px"
    },
    itemInfo: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      flex: "1 1 200px"
    },
    qtyControls: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      background: "#f9f9f9",
      padding: "5px 10px",
      borderRadius: "10px"
    },
    priceTag: {
      fontWeight: "bold",
      minWidth: "80px",
      textAlign: "right"
    },
    footer: {
      marginTop: "20px",
      textAlign: "right"
    },
    checkout: {
      width: "100%",
      padding: "15px",
      background: "#1b5e20",
      color: "white",
      border: "none",
      borderRadius: "10px",
      fontSize: "18px",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "15px",
      transition: "0.3s"
    },
    qtyBtn: {
      padding: "5px 12px",
      border: "1px solid #ddd",
      borderRadius: "5px",
      cursor: "pointer",
      background: "white"
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading cart...</div>;

  return (
    <section style={styles.section}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={{ color: "#1b5e20", margin: 0 }}>My Cart 🛒</h2>
          <Link to="/product" style={{ textDecoration: "none", color: "#2e7d32", fontWeight: "bold" }}>← Back</Link>
        </div>

        {cartItems.length > 0 ? (
          <div>
            {cartItems.map(item => (
              <div key={item.id} style={styles.itemCard}>
                {/* Item Details */}
                <div style={styles.itemInfo}>
                  <img src={item.img} alt="" style={{ width: "50px", height: "50px", borderRadius: "8px", objectFit: "cover" }} />
                  <div>
                    <div style={{ fontWeight: "600" }}>{item.name}</div>
                    <div style={{ fontSize: "12px", color: "#666" }}>₹{item.price} each</div>
                  </div>
                </div>

                {/* Qty Controls */}
                <div style={styles.qtyControls}>
                  <button style={styles.qtyBtn} onClick={() => decreaseQty(item.id)}>-</button>
                  <span style={{ fontWeight: "bold" }}>{item.qty}</span>
                  <button style={styles.qtyBtn} onClick={() => increaseQty(item.id)}>+</button>
                </div>

                {/* Subtotal & Delete */}
                <div style={styles.priceTag}>₹{item.price * item.qty}</div>
                
                <button 
                  onClick={() => removeItem(item.id)}
                  style={{ border: "none", background: "none", color: "#d32f2f", cursor: "pointer", fontSize: "14px" }}
                >
                  <i className="fas fa-trash"></i> Remove
                </button>
              </div>
            ))}

            <div style={styles.footer}>
              <p style={{ margin: "5px 0", color: "#666" }}>Subtotal: ₹{grandTotal}</p>
              <p style={{ margin: "5px 0", color: "#2e7d32", fontWeight: "bold" }}>Shipping: FREE</p>
              <h2 style={{ margin: "10px 0", color: "#1b5e20" }}>Grand Total: ₹{grandTotal}</h2>
              <button 
                style={styles.checkout} 
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
              >
                Checkout Now
              </button>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <h3 style={{ color: "#888" }}>Your cart is empty 🌿</h3>
            <Link to="/product" style={{ color: "#1b5e20", fontWeight: "bold" }}>Explore Products</Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;