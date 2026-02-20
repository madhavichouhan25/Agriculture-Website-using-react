import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900); 
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/product");
    } catch (err) {
      if (err.code === "auth/invalid-credential") {
        setError("Invalid email or password.");
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    wrapper: {
      height: "100vh",
      width: "100%",
      display: "flex",
      flexDirection: isMobile ? "column" : "row", 
      overflow: isMobile ? "auto" : "hidden",
      fontFamily: "'Poppins', sans-serif",
    },
    imageSide: {
      flex: "1.3",
      display: isMobile ? "none" : "block", 
      backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      position: "relative",
    },
    branding: {
      position: "absolute",
      top: "40px",
      left: "40px",
      color: "white",
      fontSize: "24px",
      fontWeight: "bold",
    },
    quoteBox: {
      position: "absolute",
      bottom: "60px",
      left: "60px",
      color: "white",
      maxWidth: "500px",
    },
    formSide: {
      flex: "1",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: isMobile ? "40px 20px" : "60px",
    },
    formContainer: {
      width: "100%",
      maxWidth: "380px",
    },
    label: {
      display: "block",
      marginBottom: "8px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#444",
    },
    input: {
      width: "100%",
      padding: "14px",
      marginBottom: "20px",
      borderRadius: "8px",
      border: "1px solid #e0e0e0",
      fontSize: "15px",
      outline: "none",
      boxSizing: "border-box",
      backgroundColor: "#f9f9f9",
    },
    loginBtn: {
      width: "100%",
      padding: "16px",
      background: loading ? "#ccc" : "#1b5e20",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "700",
      fontSize: "16px",
      cursor: loading ? "not-allowed" : "pointer",
      boxShadow: "0 4px 12px rgba(27, 94, 32, 0.2)",
    },
    errorContainer: {
      marginTop: "20px",
      padding: "12px",
      borderRadius: "8px",
      backgroundColor: "#fff5f5",
      color: "#c53030",
      fontSize: "13px",
      textAlign: "center",
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* LEFT SIDE: Image (Hidden on Mobile) */}
      <div style={styles.imageSide}>
        <div style={styles.branding}>AGROFARM.</div>
        <div style={styles.quoteBox}>
          <h1 style={{ fontSize: "48px", lineHeight: "1.2", marginBottom: "15px" }}>
            The Future of <br/> Organic Farming.
          </h1>
          <p style={{ fontSize: "18px", opacity: "0.8" }}>
            Connecting the beauty of nature with the efficiency of modern technology.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: Form */}
      <div style={styles.formSide}>
        <div style={styles.formContainer}>
          {/* Logo only for Mobile */}
          {isMobile && <h3 style={{color: "#1b5e20", marginBottom: "20px"}}>AGROFARM.</h3>}
          
          <h2 style={{ fontSize: isMobile ? "28px" : "32px", fontWeight: "800", color: "#111", marginBottom: "10px" }}>
            Sign In
          </h2>
          <p style={{ color: "#777", marginBottom: "35px", fontSize: "15px" }}>
            Enter your account details to continue.
          </p>

          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" disabled={loading} style={styles.loginBtn}>
              {loading ? "Authenticating..." : "Login to Account"}
            </button>
          </form>

          <div style={{ marginTop: "30px", textAlign: "center", fontSize: "14px", color: "#666" }}>
            Don't have an account? 
            <Link to="/register" style={{ color: "#1b5e20", textDecoration: "none", fontWeight: "700", marginLeft: "5px" }}>
              Create One
            </Link>
          </div>

          {error && <div style={styles.errorContainer}>{error}</div>}
        </div>
      </div>
    </div>
  );
}

export default Login;