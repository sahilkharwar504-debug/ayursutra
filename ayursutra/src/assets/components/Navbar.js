import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Track window resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Pricing", to: "/Details" },
    { name: "Slot Booking", to: "/Booking" },
    { name: "My Profile", to: "/Dashboard" },
    { name: "Register", to: "/Register" },
    { name: "Admin", to: "/Admin" },
  ];

  const handleMouseOver = (e) => {
    e.target.style.background = "#558b2f";
    e.target.style.color = "#fff";
    e.target.style.transform = "scale(1.05)";
    e.target.style.transition = "all 0.3s ease";
  };

  const handleMouseOut = (e) => {
    if (!e.target.classList.contains("active-link")) {
      e.target.style.background = "transparent";
      e.target.style.color = "#2e7d32";
      e.target.style.transform = "scale(1)";
    }
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "linear-gradient(to right, #e8f5e9, #c5e1a5)",
        padding: "15px 30px",
        borderBottom: "2px solid #a5d6a7",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 3px 12px rgba(0,0,0,0.12)",
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontWeight: "bold",
          fontSize: "22px",
          color: "#2e7d32",
          cursor: "pointer",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <img
          src={process.env.PUBLIC_URL + "/ayursutra.png"}
          alt="Ayursutra Logo"
          style={{
            height: 48,
            width: 48,
            objectFit: "contain",
            transition: "transform 0.3s ease",
          }}
        />
        <span
          style={{
            fontFamily: "Playfair Display, serif",
            fontWeight: 900,
            fontSize: "2.3rem",
            letterSpacing: "2px",
            color: "#145a23",
            textShadow: "2px 2px 0 #fff, 0 2px 8px #145a23, 0 1px 0 #fff",
            display: "inline-block",
            padding: "0 8px",
            borderRadius: "8px",
            transition: "transform 0.3s, text-shadow 0.3s",
          }}
        >
          Ayursutra
        </span>
      </div>

      {/* Desktop Links */}
      {windowWidth > 768 && (
        <nav style={{ display: "flex", gap: "25px", alignItems: "center" }}>
          {navLinks.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.name}
                to={item.to}
                className={isActive ? "active-link" : ""}
                style={{
                  textDecoration: "none",
                  fontSize: "16px",
                  fontWeight: 500,
                  color: isActive ? "#fff" : "#2e7d32",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  background: isActive ? "#558b2f" : "transparent",
                  boxShadow: isActive ? "0 4px 12px rgba(0,0,0,0.2)" : "none",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseOver={handleMouseOver}
                onMouseOut={handleMouseOut}
              >
                {item.name}
                <span
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    height: "3px",
                    width: "0",
                    backgroundColor: "#fff",
                    borderRadius: "2px",
                    transition: "width 0.3s ease",
                  }}
                  className="underline"
                />
              </Link>
            );
          })}
        </nav>
      )}

      {/* Hamburger for Mobile */}
      {windowWidth <= 768 && (
        <div
          style={{
            fontSize: "28px",
            cursor: "pointer",
            color: "#2e7d32",
            transition: "transform 0.3s ease",
          }}
          onClick={() => setMenuOpen(!menuOpen)}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          ☰
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && windowWidth <= 768 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            background: "#f1f8e9",
            borderTop: "2px solid #a5d6a7",
            padding: "15px",
            position: "absolute",
            top: "65px",
            right: "0",
            width: "100%",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            animation: "slideDown 0.3s ease forwards",
            zIndex: 999,
          }}
        >
          {navLinks.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.name}
                to={item.to}
                className={isActive ? "active-link" : ""}
                style={{
                  textDecoration: "none",
                  fontSize: "16px",
                  fontWeight: 500,
                  color: isActive ? "#fff" : "#2e7d32",
                  padding: "10px 16px",
                  borderRadius: "20px",
                  background: isActive ? "#558b2f" : "transparent",
                  margin: "6px 0",
                  transition: "all 0.3s ease",
                  boxShadow: isActive ? "0 4px 12px rgba(0,0,0,0.2)" : "none",
                }}
                onClick={() => setMenuOpen(false)}
                onMouseOver={handleMouseOver}
                onMouseOut={handleMouseOut}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes slideDown {
            0% { opacity: 0; transform: translateY(-20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .active-link:hover span.underline {
            width: 100%;
          }
          a:hover span.underline {
            width: 100%;
          }
        `}
      </style>
    </header>
  );
}
