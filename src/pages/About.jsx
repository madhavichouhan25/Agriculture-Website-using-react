import React from "react";
import { Link } from "react-router-dom";
import aboutImage from '../assets/images/about.png';

function About() {
  // Mobile check karne ke liye simple hook ya logic ki jagah hum CSS media queries ka use karenge
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    section: {
      minHeight: "100vh", // Height fix ki taaki mobile par scroll ho sake
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1495107336281-199516748231?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed", // Background fixed rakha hai premium feel ke liye
      fontFamily: "'Poppins', sans-serif",
      padding: isMobile ? "60px 20px 20px 20px" : "40px",
      boxSizing: "border-box"
    },
    glassCard: {
      background: "rgba(255, 255, 255, 0.85)",
      backdropFilter: "blur(15px)",
      WebkitBackdropFilter: "blur(15px)",
      borderRadius: "30px",
      display: "flex",
      flexDirection: isMobile ? "column" : "row", // Mobile par vertical layout
      maxWidth: "1100px",
      width: "100%",
      minHeight: isMobile ? "auto" : "80vh",
      boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
      overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.4)",
      position: "relative"
    },
    textSection: {
      flex: "1",
      padding: isMobile ? "30px" : "60px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      zIndex: 2,
      order: isMobile ? 2 : 1 // text on mobile
    },
    imageSection: {
      flex: "1",
      background: `url('https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      minHeight: isMobile ? "250px" : "auto",
      order: isMobile ? 1 : 2 
    },
    title: {
      fontSize: isMobile ? "28px" : "38px",
      color: "#1b5e20",
      fontWeight: "800",
      marginBottom: "20px",
      letterSpacing: "-1px",
      lineHeight: "1.2"
    },
    paragraph: {
      fontSize: isMobile ? "14px" : "16px",
      color: "#444",
      lineHeight: "1.8",
      marginBottom: "20px"
    },
    btn: {
      display: "inline-block",
      width: isMobile ? "100%" : "fit-content", 
      textAlign: "center",
      padding: "12px 35px",
      background: "#2e7d32",
      color: "white",
      textDecoration: "none",
      borderRadius: "50px",
      fontWeight: "600",
      boxShadow: "0 10px 20px rgba(46, 125, 50, 0.3)",
      transition: "0.3s",
      boxSizing: "border-box"
    },
    backArrow: {
      position: "absolute",
      top: "20px",
      left: "20px",
      textDecoration: "none",
      color: "#1b5e20",
      fontSize: "20px",
      fontWeight: "bold",
      zIndex: 100,
      background: "rgba(255,255,255,0.9)",
      width: "40px",
      height: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "50%",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
    },
    floatingImg: {
      width: isMobile ? "70%" : "80%",
      height: "auto",
      borderRadius: "20px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
      transform: isMobile ? "rotate(0deg)" : "rotate(-3deg)", 
      margin: isMobile ? "20px 0" : "0"
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.glassCard}>
        
        {/* Back Arrow */}
        <Link to="/" style={styles.backArrow} title="Go Back">←</Link>

        {/* Text Content */}
        <div style={styles.textSection}>
          <h2 style={styles.title}>🌱 Roots of Our Agriculture</h2>
          <p style={styles.paragraph}>
            Agriculture is more than just farming; it is the backbone of our survival. 
            We are dedicated to empowering farmers with high-yield seeds, smart tools, 
            and modern techniques that respect the earth.
          </p>
          <p style={styles.paragraph}>
            By bridging the gap between technology and traditional wisdom, we ensure 
            sustainable growth and fair opportunities for every cultivator.
          </p>

          <a
            href="https://en.wikipedia.org/wiki/Agriculture"
            target="_blank"
            rel="noreferrer"
            style={styles.btn}
            onMouseOver={(e) => {
                e.target.style.transform = "translateY(-3px)";
                e.target.style.background = "#1b5e20";
            }}
            onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.background = "#2e7d32";
            }}
          >
            Explore History
          </a>
        </div>

        {/* Image Section */}
        <div style={styles.imageSection}>
          <img 
            src={aboutImage} 
            alt="Agriculture" 
            style={styles.floatingImg} 
          />
        </div>

      </div>
    </section>
  );
}

export default About;