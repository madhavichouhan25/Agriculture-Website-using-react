import React, { useState, useEffect } from "react";
import "../css/product.css";

// Firebase
import { db, auth } from "../firebase";
import { collection, getDocs, doc, getDoc, setDoc } from "firebase/firestore";

function Product() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Products from Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "agriculture_products"));
        const firebaseData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(firebaseData);
        setFilteredProducts(firebaseData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ✅ Filter Category
  const filterCategory = (category) => {
    setActiveCategory(category);
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((item) => item.category === category);
      setFilteredProducts(filtered);
    }
  };

  // ✅ Add To Cart Logic
  const addToCart = async (product) => {
    const user = auth.currentUser;
    if (!user) {
      alert("Please login first to add items to cart 🛡️");
      return;
    }

    const cartRef = doc(db, "carts", user.uid);

    try {
      const cartSnap = await getDoc(cartRef);
      let currentItems = [];

      if (cartSnap.exists()) {
        currentItems = cartSnap.data().items || [];
      }

      const existingItemIndex = currentItems.findIndex(item => item.id === product.id);

      if (existingItemIndex > -1) {
        // Quantity update
        currentItems[existingItemIndex].qty += 1;
      } else {
        // New item push
        currentItems.push({
          id: product.id,
          name: product.name,
          price: Number(product.price),
          img: product.img || "https://via.placeholder.com/150",
          qty: 1
        });
      }

      // Final save to Firestore
      await setDoc(cartRef, { items: currentItems }, { merge: true });
      alert(`${product.name} added to cart ✅`);

    } catch (error) {
      console.error("Cart Error:", error);
      alert("Failed to add item to cart ❌");
    }
  };

  // --- RESPONSIVE INLINE STYLES ---
  const styles = {
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "20px"
    },
    categoryWrapper: {
      display: "flex",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: "10px",
      marginBottom: "30px"
    },
    grid: {
      display: "grid",
      
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: "25px",
      padding: "10px"
    },
    loading: {
      textAlign: "center",
      padding: "100px",
      fontSize: "1.2rem",
      color: "#1b5e20"
    }
  };

  return (
    <main style={styles.container}>
      <div className="section-title">
        <h2 style={{ textAlign: "center", color: "#1b5e20" }}>Our Featured Products</h2>
        <div className="underline" style={{ margin: "10px auto" }}>
          <span></span>
          <i className="fas fa-leaf"></i>
          <span></span>
        </div>
      </div>

      {/* ✅ Category Buttons - Responsive */}
      <div style={styles.categoryWrapper}>
        {["all", "seeds", "fertilizers", "tools", "plants"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => filterCategory(cat)}
            style={{
              padding: "10px 20px",
              borderRadius: "25px",
              border: "1px solid #1b5e20",
              cursor: "pointer",
              backgroundColor: activeCategory === cat ? "#1b5e20" : "transparent",
              color: activeCategory === cat ? "#fff" : "#1b5e20",
              fontWeight: "600",
              transition: "0.3s"
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* ✅ Product List - Fully Responsive Grid */}
      {loading ? (
        <div style={styles.loading}>🌾 Loading Products...</div>
      ) : (
        <div style={styles.grid}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id} style={{
                background: "#fff",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s"
              }}>
                {product.badge && (
                  <div className="badge" style={{
                    position: "absolute", background: "#f44336", color: "white",
                    padding: "5px 10px", fontSize: "12px", borderRadius: "0 0 10px 0"
                  }}>
                    {product.badge}
                  </div>
                )}

                <div className="img-container" style={{ height: "200px" }}>
                  <img
                    src={product.img || "https://via.placeholder.com/300x200?text=No+Image"}
                    alt={product.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                <div className="product-info" style={{ padding: "15px", flexGrow: 1, display: "flex", flexDirection: "column" }}>
                  <p className="category-name" style={{ fontSize: "12px", color: "#888", textTransform: "uppercase" }}>
                    {product.type || "Agriculture"}
                  </p>
                  <h3 style={{ margin: "10px 0", fontSize: "1.1rem" }}>{product.name}</h3>
                  <p className="price" style={{ fontWeight: "bold", color: "#1b5e20", fontSize: "1.2rem" }}>₹{product.price}</p>
                  
                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                    style={{
                      marginTop: "auto",
                      padding: "12px",
                      background: "#1b5e20",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px"
                    }}
                  >
                    <i className="fas fa-shopping-cart"></i>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: "center", gridColumn: "1 / -1", padding: "50px" }}>
              <h3>No products found 🌾</h3>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

export default Product;