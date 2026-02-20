import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    container: {
      height: isMobile ? "auto" : "100vh",
      minHeight: "100vh",
      width: "100%",
      overflowX: "hidden", 
      position: "relative",
      fontFamily: "'Poppins', sans-serif",
    },
    background: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage: `linear-gradient(to ${isMobile ? 'bottom' : 'right'}, rgba(0,0,0,0.8), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      zIndex: -1,
    },
    contentWrapper: {
      height: "100%",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: isMobile ? "100px 20px 40px" : "0 8%", 
      color: "white",
      boxSizing: "border-box"
    },
    heroTitle: {
      fontSize: isMobile ? "36px" : "65px",
      fontWeight: "800",
      lineHeight: "1.2",
      maxWidth: "750px",
      marginBottom: "20px",
      textShadow: "2px 4px 10px rgba(0,0,0,0.3)",
    },
    heroSubtitle: {
      fontSize: isMobile ? "16px" : "20px",
      maxWidth: "550px",
      marginBottom: "35px",
      opacity: "0.9",
      lineHeight: "1.6",
      fontWeight: "300",
    },
    btnGroup: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: "15px",
    },
    primaryBtn: {
      padding: "14px 40px",
      background: "#2e7d32",
      color: "white",
      textDecoration: "none",
      borderRadius: "50px",
      fontWeight: "700",
      fontSize: isMobile ? "16px" : "18px",
      textAlign: "center",
      boxShadow: "0 10px 25px rgba(46, 125, 50, 0.4)",
      transition: "0.3s",
    },
    secondaryBtn: {
      padding: "14px 40px",
      border: "2px solid white",
      color: "white",
      textDecoration: "none",
      borderRadius: "50px",
      fontWeight: "600",
      fontSize: isMobile ? "16px" : "18px",
      textAlign: "center",
      backdropFilter: "blur(5px)",
      transition: "0.3s ease",
    },
    featuresRow: {
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: isMobile ? "15px" : "30px",
      marginTop: isMobile ? "50px" : "70px",
    },
    featureItem: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
      background: "rgba(255,255,255,0.12)",
      padding: "12px 20px",
      borderRadius: "18px",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.25)",
    },
    icon: {
      fontSize: "24px",
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.background}></div>

      <div style={styles.contentWrapper}>
        
        <h1 style={styles.heroTitle}>
          Pure Farming. <br />
          <span style={{ color: "#81c784" }}>Fresh From the Fields.</span>
        </h1>

        <p style={styles.heroSubtitle}>
          Discover the power of nature with 100% chemical-free products. 
          Bringing the finest organic seeds and tools directly to your doorstep.
        </p>

        <div style={styles.btnGroup}>
          <Link 
            to="/product" 
            style={styles.primaryBtn}
            onMouseOver={(e) => { e.target.style.background = "#1b5e20"; e.target.style.transform = "translateY(-3px)"; }}
            onMouseOut={(e) => { e.target.style.background = "#2e7d32"; e.target.style.transform = "translateY(0)"; }}
          >
            Shop Now
          </Link>
          
          <Link 
            to="/about" 
            style={styles.secondaryBtn}
            onMouseOver={(e) => { e.target.style.background = "white"; e.target.style.color = "#1b5e20"; }}
            onMouseOut={(e) => { e.target.style.background = "transparent"; e.target.style.color = "white"; }}
          >
            Our Story
          </Link>
        </div>

        {/* Feature Highlights Card Row */}
        <div style={styles.featuresRow}>
          <div style={styles.featureItem}>
            <span style={styles.icon}>🌱</span>
            <div>
              <div style={{ fontWeight: "700", fontSize: "14px", color: "#81c784" }}>100% Organic</div>
              <div style={{ fontSize: "11px", opacity: 0.8 }}>No Chemicals</div>
            </div>
          </div>
          
          <div style={styles.featureItem}>
            <span style={styles.icon}>🚜</span>
            <div>
              <div style={{ fontWeight: "700", fontSize: "14px", color: "#81c784" }}>Modern Tech</div>
              <div style={{ fontSize: "11px", opacity: 0.8 }}>Efficient Tools</div>
            </div>
          </div>

          <div style={styles.featureItem}>
            <span style={styles.icon}>🤝</span>
            <div>
              <div style={{ fontWeight: "700", fontSize: "14px", color: "#81c784" }}>Direct Trade</div>
              <div style={{ fontSize: "11px", opacity: 0.8 }}>Fair For Farmers</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;