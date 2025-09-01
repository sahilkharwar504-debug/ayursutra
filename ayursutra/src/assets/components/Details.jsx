import React, { useState } from "react";
import styled, { keyframes } from "styled-components";

// 🌿 Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const glow = keyframes`
  0% { box-shadow: 0 0 5px rgba(102,187,106,0.3); }
  50% { box-shadow: 0 0 20px rgba(102,187,106,0.6); }
  100% { box-shadow: 0 0 5px rgba(102,187,106,0.3); }
`;

// 🌿 Container
const PageContainer = styled.div`
  font-family: 'Segoe UI', sans-serif;
  position: relative;
  min-height: 100vh;
  padding: 40px 15px;
  color: #2e7d32;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    z-index: 0;
    background: url('/ayurveda-medicine-background_1022134-17883.avif') center center/cover no-repeat;
    filter: blur(10px) brightness(0.85);
    opacity: 0.85;
  }
  > * {
    position: relative;
    z-index: 1;
  }
`;

// 🌿 Title
const Title = styled.h1`
  text-align: center;
  margin-bottom: 40px;
  font-size: 2.6em;
  font-weight: bold;
  background: linear-gradient(to right, #66bb6a, #2e7d32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${fadeIn} 1s ease;
`;

// 🌿 Therapy Card
const TherapyBox = styled.div`
  background-color: #ffffff;
  border-left: 6px solid #66bb6a;
  border-radius: 12px;
  padding: 25px;
  margin: 25px auto;
  width: 90%;
  max-width: 820px;
  box-shadow: 0 6px 16px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  animation: ${fadeIn} 0.9s ease;
  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 10px 22px rgba(0,0,0,0.15);
    animation: ${glow} 2s infinite ease-in-out;
  }
`;

// 🌿 Therapy Title
const TherapyTitle = styled.h2`
  color: #2e7d32;
  margin-bottom: 12px;
  font-size: 1.7em;
  border-bottom: 2px dashed #c8e6c9;
  padding-bottom: 6px;
`;

// 🌿 Price
const Price = styled.p`
  font-weight: bold;
  color: #c62828;
  font-size: 1.15em;
  margin-top: 10px;
`;

// 🌿 Book Button
const BookButton = styled.button`
  background: linear-gradient(to right, #66bb6a, #388e3c);
  color: white;
  padding: 10px 25px;
  border-radius: 8px;
  font-size: 1em;
  margin-top: 15px;
  display: inline-block;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    background: linear-gradient(to right, #388e3c, #2e7d32);
    transform: scale(1.05);
  }
`;

// 🌿 Appointment Card
const AppointmentCard = styled.div`
  background: #ffffff;
  border: 2px solid #66bb6a;
  border-radius: 12px;
  padding: 20px;
  margin: 20px auto;
  width: 90%;
  max-width: 600px;
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
  animation: ${fadeIn} 1s ease;
`;

const CancelButton = styled.button`
  background: #c62828;
  color: white;
  padding: 8px 18px;
  border-radius: 6px;
  font-size: 0.9em;
  margin-top: 10px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  &:hover {
    background: #a31515;
    transform: scale(1.05);
  }
`;

export default function Details() {
  const therapies = [
    {
      name: "Panchkarma",
      duration: "1 hour daily (for 12 days)",
      procedure:
        "Therapeutic emesis to eliminate Kapha toxins. 5 karmas: Vamana, Virechana, Basti, Nasya, and Raktamokshana.",
      price: "₹20,000",
    },
    {
      name: "Shirodhara",
      duration: "45 minutes daily (7–10 days)",
      procedure:
        "Continuous pouring of warm oil on the forehead to calm the nervous system.",
      price: "₹15,000",
    },
    {
      name: "Abhyanga",
      duration: "60 minutes (7–10 days)",
      procedure:
        "Full-body oil massage to improve circulation and relax muscles.",
      price: "₹10,000",
    },
    {
      name: "Swedana",
      duration: "30 minutes (5–7 days)",
      procedure:
        "Herbal steam therapy to open pores and eliminate toxins through sweat.",
      price: "₹7,000",
    },
    {
      name: "Pizhichil",
      duration: "60 minutes (5–7 days)",
      procedure:
        "Warm medicated oil is poured over the body while gently massaged.",
      price: "₹4,000",
    },
    {
      name: "Kati Basti",
      duration: "45 minutes (5–7 days)",
      procedure:
        "Warm oil is pooled over the lower back to relieve pain and stiffness.",
      price: "₹7,500",
    },
  ];

  const [appointment, setAppointment] = useState(null);

  const handleBook = (therapy) => {
    setAppointment({
      therapy: therapy.name,
      duration: therapy.duration,
      price: therapy.price,
      date: new Date().toLocaleDateString(),
      status: "Active",
    });
  };

  const handleCancel = () => {
    setAppointment(null);
    alert("Your appointment has been cancelled ❌");
  };

  return (
    <PageContainer>
      <Title>🌿 Ayurvedic Therapy Packages</Title>

      {/* Therapy List */}
      {therapies.map((t, idx) => (
        <TherapyBox key={idx}>
          <TherapyTitle>{t.name}</TherapyTitle>
          <p><strong>Duration:</strong> {t.duration}</p>
          <p><strong>Procedure:</strong> {t.procedure}</p>
          <Price>Price: {t.price}</Price>
          <BookButton onClick={() => handleBook(t)}>Book Now</BookButton>
        </TherapyBox>
      ))}

      {/* Appointment Card */}
      {appointment && (
        <AppointmentCard>
          <h2>📋 Appointment Details</h2>
          <p><strong>Therapy:</strong> {appointment.therapy}</p>
          <p><strong>Duration:</strong> {appointment.duration}</p>
          <p><strong>Price:</strong> {appointment.price}</p>
          <p><strong>Date:</strong> {appointment.date}</p>
          <p><strong>Status:</strong> {appointment.status}</p>
          <CancelButton onClick={handleCancel}>Cancel Appointment</CancelButton>
        </AppointmentCard>
      )}
    </PageContainer>
  );
}
