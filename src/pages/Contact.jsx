import React, { useState, useEffect } from "react";
import "../css/contact.css";
import { Link } from "react-router-dom";

function Contact() {
 
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    section: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: isMobile ? "80px 15px 40px" : "40px 20px", 
      backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1592982537447-7440770cbfc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
      backgroundSize: "cover",
      backgroundAttachment: "fixed",
      backgroundPosition: "center",
      fontFamily: "'Poppins', sans-serif",
    },
    glassWrapper: {
      background: "rgba(255, 255, 255, 0.85)",
      backdropFilter: "blur(15px)",
      WebkitBackdropFilter: "blur(15px)",
      borderRadius: "30px",
      display: "flex",
      flexDirection: isMobile ? "column" : "row", 
      maxWidth: "1100px",
      width: "100%",
      overflow: "hidden",
      boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
      border: "1px solid rgba(255,255,255,0.4)",
    },
    infoSide: {
      flex: isMobile ? "1" : "1 1 400px",
      padding: isMobile ? "30px" : "50px",
      background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    formSide: {
      flex: isMobile ? "1" : "1 1 500px",
      padding: isMobile ? "30px" : "50px",
      background: "transparent",
    },
    inputGrid: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", 
      gap: "15px",
    },
    input: {
      width: "100%",
      padding: "12px 15px",
      marginBottom: "20px",
      borderRadius: "12px",
      border: "1px solid #ddd",
      background: "rgba(255,255,255,0.9)",
      outline: "none",
      fontSize: "15px",
      boxSizing: "border-box"
    },
    submitBtn: {
      width: "100%",
      padding: "15px",
      background: "#1b5e20",
      color: "white",
      border: "none",
      borderRadius: "12px",
      fontWeight: "bold",
      fontSize: "16px",
      cursor: "pointer",
      boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
      transition: "0.3s"
    },
    iconCircle: {
      width: "35px",
      height: "35px",
      background: "rgba(255,255,255,0.2)",
      borderRadius: "50%",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      marginRight: "15px",
      fontSize: "16px"
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.glassWrapper}>
        
        {/* LEFT SIDE: INFO */}
        <div style={styles.infoSide}>
          <h2 style={{ fontSize: isMobile ? "26px" : "32px", marginBottom: "15px" }}>Say Hello! 🌱</h2>
          <p style={{ opacity: "0.9", lineHeight: "1.6", marginBottom: "30px", fontSize: isMobile ? "14px" : "16px" }}>
            Whether you have a question about our organic seeds, fertilizers, or just want to talk farming—we're here to help.
          </p>

          <div style={{ marginBottom: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
              <div style={styles.iconCircle}>📍</div>
              <span style={{fontSize: isMobile ? "13px" : "15px"}}>Indore, Madhya Pradesh, India</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
              <div style={styles.iconCircle}>📞</div>
              <span style={{fontSize: isMobile ? "13px" : "15px"}}>+91 9009395674</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
              <div style={styles.iconCircle}>✉️</div>
              <span style={{fontSize: isMobile ? "13px" : "15px"}}>dhruvsoni7220@gmail.com</span>
            </div>
          </div>

          <div style={{ marginTop: "20px", display: "flex", gap: "20px" }}>
             <span style={{ fontSize: "20px", cursor: "pointer" }}>🌐</span>
             <span style={{ fontSize: "20px", cursor: "pointer" }}>📘</span>
             <span style={{ fontSize: "20px", cursor: "pointer" }}>📸</span>
          </div>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div style={styles.formSide}>
          <h3 style={{ color: "#1b5e20", fontSize: isMobile ? "20px" : "24px", marginBottom: "5px" }}>Send a Message</h3>
          <p style={{ color: "#666", marginBottom: "25px", fontSize: "13px" }}>We'll get back to you within 24 hours.</p>
          
          <form onSubmit={(e) => e.preventDefault()}>
            <div style={styles.inputGrid}>
              <input style={styles.input} type="text" placeholder="Full Name" required />
              <input style={styles.input} type="email" placeholder="Email Address" required />
            </div>
            <input style={styles.input} type="text" placeholder="Subject (e.g. Bulk Seeds Inquiry)" />
            <textarea
              style={{ ...styles.input, height: "100px", resize: "none" }}
              placeholder="How can we help you?"
              required
            ></textarea>
            
            <button 
              type="submit" 
              style={styles.submitBtn}
              onMouseOver={(e) => e.target.style.background = "#2e7d32"}
              onMouseOut={(e) => e.target.style.background = "#1b5e20"}
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;