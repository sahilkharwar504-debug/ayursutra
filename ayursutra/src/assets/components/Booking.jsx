import React, { useState, useEffect } from "react";

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    date: "",
    time: "",
    therapy: "Panchkarma",
  });

  const [appointments, setAppointments] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [toast, setToast] = useState(null);

  // Load appointments
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(saved);
  }, []);

  const saveAppointments = (updated) => {
    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAppointment = { ...formData, id: Date.now() };
    const updated = [...appointments, newAppointment];
    saveAppointments(updated);

    setFormData({
      name: "",
      contact: "",
      date: "",
      time: "",
      therapy: "Panchkarma",
    });

    setToast("✅ Appointment booked successfully!");
    setTimeout(() => setToast(null), 3000);
  };

  const handleCancel = (id) => {
    const updated = appointments.filter((appt) => appt.id !== id);
    saveAppointments(updated);

    setToast("❌ Appointment cancelled");
    setTimeout(() => setToast(null), 3000);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#2e7d32",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      background: 'url("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1500&q=80") center/cover no-repeat',
      position: "relative",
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
    formCard: {
      position: "relative",
      zIndex: 1,
      background: "rgba(255, 255, 255, 0.85)",
      padding: "30px",
      borderRadius: "16px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
      border: "1px solid #c8e6c9",
      maxWidth: "600px",
      width: "100%",
      marginBottom: "35px",
      backdropFilter: "blur(6px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    title: {
      fontSize: "24px",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "20px",
      background: "linear-gradient(to right, #81c784, #388e3c)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    formGroup: {
      display: "flex",
      flexDirection: "column",
      marginBottom: "16px",
    },
    label: {
      marginBottom: "6px",
      fontWeight: "bold",
      color: "#33691e",
      fontSize: "14px",
    },
    input: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #a5d6a7",
      fontSize: "15px",
      outline: "none",
      transition: "all 0.3s ease",
    },
    button: {
      width: "100%",
      padding: "14px",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(to right, #66bb6a, #388e3c)",
      color: "#fff",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "transform 0.2s ease",
      marginTop: "10px",
    },
    appointmentsWrapper: {
      position: "relative",
      zIndex: 1,
      width: "100%",
      maxWidth: "600px",
    },
    appointmentCard: {
      background: "rgba(255,255,255,0.85)",
      padding: "20px",
      borderRadius: "14px",
      marginBottom: "20px",
      borderLeft: "6px solid #66bb6a",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      cursor: "pointer",
      transition: "transform 0.2s ease",
      backdropFilter: "blur(6px)",
      boxSizing: "border-box",
    },
    cancelBtn: {
      marginTop: "12px",
      padding: "10px 16px",
      borderRadius: "8px",
      border: "none",
      background: "#c62828",
      color: "#fff",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "bold",
    },
    toast: {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      background: "#388e3c",
      color: "#fff",
      padding: "12px 20px",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      fontWeight: "bold",
      zIndex: 999,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.blurOverlay}></div>

      {/* Form Section */}
      <div
        style={styles.formCard}
        onMouseEnter={(e) =>
          Object.assign(e.currentTarget.style, {
            transform: "scale(1.02)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.18)",
          })
        }
        onMouseLeave={(e) =>
          Object.assign(e.currentTarget.style, {
            transform: "scale(1)",
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
          })
        }
      >
        <h2 style={styles.title}>📅 Book Your Appointment</h2>
        <form onSubmit={handleSubmit}>
          {["name", "contact", "date", "time"].map((field) => (
            <div style={styles.formGroup} key={field}>
              <label style={styles.label}>
                {field === "name"
                  ? "Full Name"
                  : field === "contact"
                  ? "Contact Number"
                  : field === "date"
                  ? "Select Date"
                  : "Time Slot"}
              </label>
              <input
                style={styles.input}
                type={field === "date" ? "date" : field === "time" ? "time" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

          <div style={styles.formGroup}>
            <label style={styles.label}>Therapy Type</label>
            <select
              style={styles.input}
              name="therapy"
              value={formData.therapy}
              onChange={handleChange}
            >
              <option value="Panchkarma">🌿 Panchkarma</option>
              <option value="Shirodhara">🪷 Shirodhara</option>
              <option value="Abhyanga">💆 Abhyanga</option>
            </select>
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Confirm Booking
          </button>
        </form>
      </div>

      {/* Appointment List */}
      {appointments.length > 0 && (
        <div style={styles.appointmentsWrapper}>
          <h2 style={styles.title}>📋 Your Appointments</h2>
          {appointments.map((appt) => (
            <div
              key={appt.id}
              style={styles.appointmentCard}
              onClick={() => setExpanded(expanded === appt.id ? null : appt.id)}
              onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <p>
                <strong>{appt.date}</strong> – {appt.therapy}
              </p>
              {expanded === appt.id && (
                <>
                  <p>
                    <strong>👤 Name:</strong> {appt.name}
                  </p>
                  <p>
                    <strong>📞 Contact:</strong> {appt.contact}
                  </p>
                  <p>
                    <strong>⏰ Time:</strong> {appt.time}
                  </p>
                  <button
                    style={styles.cancelBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCancel(appt.id);
                    }}
                  >
                    ❌ Cancel Appointment
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Toast */}
      {toast && <div style={styles.toast}>{toast}</div>}
    </div>
  );
}
