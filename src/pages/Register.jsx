import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    number: "",
    location: "",
    password: "",
    confirm: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900); // Responsive check
  const navigate = useNavigate();

  // Screen size track karne ke liye useEffect
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (formData.password !== formData.confirm) {
      setMessage("Passwords do not match! ❌");
      setLoading(false);
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        fullName: formData.fullName,
        email: formData.email,
        phoneNumber: formData.number,
        location: formData.location,
        role: "farmer",
        createdAt: new Date().toISOString()
      });

      setMessage("Registration successful! Redirecting... ✅");
      setTimeout(() => navigate("/login"), 2000);

    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setMessage("This email is already registered. ❌");
      } else {
        setMessage(error.message);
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
      flex: "1.2",
      display: isMobile ? "none" : "block", // Hide image on small screens
      backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')`,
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
    formSide: {
      flex: "1",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: isMobile ? "30px 20px" : "40px 60px",
      overflowY: "auto",
    },
    formContainer: {
      width: "100%",
      maxWidth: "450px",
    },
    inputGrid: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", // Mobile par 1 col, Desktop par 2
      gap: isMobile ? "0px" : "15px", // Gap adjustment for mobile stack
    },
    label: {
      display: "block",
      marginBottom: "5px",
      fontSize: "13px",
      fontWeight: "600",
      color: "#444",
      marginTop: "12px",
    },
    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #e0e0e0",
      fontSize: "14px",
      outline: "none",
      boxSizing: "border-box",
      backgroundColor: "#f9f9f9",
    },
    registerBtn: {
      width: "100%",
      padding: "16px",
      background: loading ? "#ccc" : "#1b5e20",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontWeight: "700",
      fontSize: "16px",
      cursor: loading ? "not-allowed" : "pointer",
      marginTop: "25px",
      boxShadow: "0 4px 12px rgba(27, 94, 32, 0.2)",
    },
    statusMessage: {
      marginTop: "15px",
      textAlign: "center",
      fontSize: "14px",
      fontWeight: "600",
      color: message.includes("successful") ? "#2e7d32" : "#d32f2f",
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Background Image Side (Hidden on Mobile) */}
      <div style={styles.imageSide}>
        <div style={styles.branding}>AGROFARM.</div>
        <div style={{ position: "absolute", bottom: "60px", left: "60px", color: "white", maxWidth: "500px" }}>
          <h1 style={{ fontSize: "48px", lineHeight: "1.1", marginBottom: "20px" }}>
            Empowering <br/> Our Farmers.
          </h1>
          <p style={{ fontSize: "18px", opacity: "0.9" }}>
            Join the digital revolution in agriculture and grow your business with us.
          </p>
        </div>
      </div>

      <div style={styles.formSide}>
        <div style={styles.formContainer}>
          {/* Mobile Logo */}
          {isMobile && <h2 style={{color: "#1b5e20", marginBottom: "10px"}}>AGROFARM.</h2>}
          
          <h2 style={{ fontSize: isMobile ? "26px" : "32px", fontWeight: "800", color: "#111", marginBottom: "5px" }}>
            Create Account
          </h2>
          <p style={{ color: "#777", marginBottom: "20px", fontSize: "14px" }}>
            Please fill in your details to register.
          </p>

          <form onSubmit={handleSubmit}>
            <label style={styles.label}>Full Name</label>
            <input
              style={styles.input}
              type="text"
              name="fullName"
              placeholder="John Smith"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <div style={styles.inputGrid}>
              <div>
                <label style={styles.label}>Email Address</label>
                <input
                  style={styles.input}
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label style={styles.label}>Mobile Number</label>
                <input
                  style={styles.input}
                  type="text"
                  name="number"
                  placeholder="+91 00000000"
                  value={formData.number}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label style={styles.label}>Farm Location</label>
            <input
              style={styles.input}
              type="text"
              name="location"
              placeholder="City, State"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <div style={styles.inputGrid}>
              <div>
                <label style={styles.label}>Password</label>
                <input
                  style={styles.input}
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label style={styles.label}>Confirm Password</label>
                <input
                  style={styles.input}
                  type="password"
                  name="confirm"
                  placeholder="••••••••"
                  value={formData.confirm}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} style={styles.registerBtn}>
              {loading ? "Registering..." : "Register Now"}
            </button>
          </form>

          <div style={{ marginTop: "20px", textAlign: "center", fontSize: "14px", color: "#666" }}>
            Already have an account? 
            <Link to="/login" style={{ color: "#1b5e20", textDecoration: "none", fontWeight: "700", marginLeft: "5px" }}>
              Login
            </Link>
          </div>

          {message && <p style={styles.statusMessage}>{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default Register;