import React, { useState } from "react";

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("registrationData", JSON.stringify(formData));
    alert("✅ Registration successful! Your profile has been saved.");
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "'Segoe UI', sans-serif",
      padding: "20px",
      position: "relative",
      background:
        'url("https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg") center/cover no-repeat',
      overflow: "hidden",
    },
    blurOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backdropFilter: "blur(12px) brightness(0.85)",
      backgroundColor: "rgba(245, 255, 240, 0.35)", // soft green overlay
      zIndex: 0,
    },
    card: {
      position: "relative",
      zIndex: 1,
      background: "rgba(255, 255, 255, 0.85)",
      padding: "30px",
      borderRadius: "16px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
      border: "1px solid #c8e6c9",
      width: "100%",
      maxWidth: "700px",
      backdropFilter: "blur(6px)",
    },
    title: {
      fontSize: "24px",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "25px",
      background: "linear-gradient(to right, #81c784, #388e3c)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    formGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px",
    },
    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #c8e6c9",
      fontSize: "15px",
      outline: "none",
      boxSizing: "border-box",
    },
    textarea: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #c8e6c9",
      fontSize: "15px",
      outline: "none",
      gridColumn: "1 / -1",
      minHeight: "80px",
      resize: "none",
    },
    button: {
      gridColumn: "1 / -1",
      padding: "14px",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(to right, #66bb6a, #388e3c)",
      color: "#fff",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "10px",
      transition: "transform 0.2s ease",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.blurOverlay}></div>

      <div style={styles.card}>
        <h2 style={styles.title}>📝 Registration</h2>
        <form onSubmit={handleSubmit} style={styles.formGrid}>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            style={styles.textarea}
            required
          />
          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
