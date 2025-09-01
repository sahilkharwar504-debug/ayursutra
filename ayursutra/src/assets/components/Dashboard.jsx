import React, { useEffect, useState } from "react";

// Simple Progress Bar
function ProgressBar({ progress }) {
  const barStyles = {
    container: {
      height: "20px",
      background: "#e5eecf",
      borderRadius: "10px",
      overflow: "hidden",
      marginTop: "10px",
    },
    bar: {
      height: "100%",
      width: `${progress}%`,
      background: "linear-gradient(to right, #66bb6a, #388e3c)",
      transition: "width 0.5s ease-in-out",
    },
  };
  return (
    <div style={barStyles.container}>
      <div style={barStyles.bar}></div>
    </div>
  );
}

export default function ProfileDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [progress, setProgress] = useState(40);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(savedAppointments);

    const savedUser = JSON.parse(localStorage.getItem("registrationData")) || null;
    setUser(savedUser);
  }, []);

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    alert(`✅ Thank you for your feedback: "${feedback}"`);
    setFeedback("");
  };

  const handleCancel = (id) => {
    const updated = appointments.filter((appt) => appt.id !== id);
    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  const styles = {
    container: {
      minHeight: "100vh",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#2e7d32",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: "20px",
      background: "url('https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1470&q=80') no-repeat center/cover",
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
    wrapper: {
      position: "relative",
      zIndex: 1,
      width: "100%",
      maxWidth: "800px",
      display: "flex",
      flexDirection: "column",
      gap: "25px",
    },
    card: {
      background: "rgba(255, 255, 255, 0.85)",
      padding: "20px",
      borderRadius: "16px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
      border: "1px solid #c8e6c9",
      backdropFilter: "blur(6px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    cardHover: {
      transform: "scale(1.02)",
      boxShadow: "0 10px 25px rgba(0,0,0,0.18)",
    },
    title: {
      fontSize: "22px",
      fontWeight: "bold",
      color: "#1b5e20",
      marginBottom: "15px",
      background: "linear-gradient(to right, #81c784, #388e3c)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textAlign: "center",
    },
    profileHeader: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginBottom: "20px",
    },
    avatar: {
      width: "90px",
      height: "90px",
      borderRadius: "50%",
      border: "3px solid #81c784",
      objectFit: "cover",
      marginBottom: "12px",
    },
    appointmentCard: {
      background: "rgba(244, 248, 239, 0.85)",
      padding: "12px",
      borderRadius: "10px",
      marginBottom: "12px",
      border: "1px solid #dbe3cf",
      transition: "transform 0.3s ease",
    },
    cancelBtn: {
      marginTop: "8px",
      padding: "8px 14px",
      borderRadius: "8px",
      border: "none",
      background: "#c62828",
      color: "#fff",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "bold",
      transition: "transform 0.2s ease",
    },
    input: {
      width: "100%",
      minHeight: "80px",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #c8e6c9",
      marginBottom: "12px",
      fontSize: "14px",
      outline: "none",
    },
    button: {
      padding: "12px 18px",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(to right, #66bb6a, #388e3c)",
      color: "#fff",
      fontSize: "15px",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "transform 0.2s ease",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.blurOverlay}></div>
      <div style={styles.wrapper}>
        {/* Profile Info */}
        <div
          style={styles.card}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.cardHover)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 6px 18px rgba(0,0,0,0.12)" })}
        >
          <div style={styles.profileHeader}>
            <img
              src="https://www.w3schools.com/w3images/avatar2.png"
              alt="Profile Avatar"
              style={styles.avatar}
            />
            <h2 style={styles.title}>👤 My Profile</h2>
            {user ? (
              <>
                <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                <p><strong>Age:</strong> {user.age}</p>
                <p><strong>Gender:</strong> {user.gender}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone}</p>
                <p><strong>Address:</strong> {user.address}</p>
                <p><strong>Active Package:</strong> Panchkarma Therapy</p>
                <p><strong>Sessions Completed:</strong> 4 / 10</p>
              </>
            ) : (
              <p>⚠️ Please complete registration to see your profile details.</p>
            )}
          </div>
          <p><strong>Progress:</strong></p>
          <ProgressBar progress={progress} />
        </div>

        {/* Upcoming Appointments */}
        <div
          style={styles.card}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.cardHover)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 6px 18px rgba(0,0,0,0.12)" })}
        >
          <h2 style={styles.title}>📅 My Appointments</h2>
          {appointments.length > 0 ? (
            appointments.map((appt) => (
              <div
                key={appt.id}
                style={styles.appointmentCard}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                <p><strong>Date:</strong> {appt.date}</p>
                <p><strong>Time:</strong> {appt.time}</p>
                <p><strong>Therapy:</strong> {appt.therapy}</p>
                <button
                  style={styles.cancelBtn}
                  onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                  onClick={() => handleCancel(appt.id)}
                >
                  ❌ Cancel
                </button>
              </div>
            ))
          ) : (
            <p>No upcoming appointments</p>
          )}
        </div>

        {/* Feedback Form */}
        <div
          style={styles.card}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.cardHover)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: "0 6px 18px rgba(0,0,0,0.12)" })}
        >
          <h2 style={styles.title}>💬 Patient Feedback</h2>
          <form onSubmit={handleFeedbackSubmit}>
            <textarea
              style={styles.input}
              placeholder="Share your experience..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            />
            <button
              style={styles.button}
              type="submit"
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            >
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
