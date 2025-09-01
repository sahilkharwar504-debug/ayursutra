// AyurSutraLandingPage.jsx
import React, { useRef, useEffect, useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { Link } from "react-router-dom";

// 🌿 Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(25px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;

// 🌿 Container
const Container = styled.div`
  font-family: 'Georgia', serif;
  background: linear-gradient(to right, #e8f5e9, #c5e1a5);
  color: #454d27;
`;

// 🌿 Hero Section
const Hero = styled.section`
  position: relative;
  min-height: 85vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 4rem 6%;
  text-align: center;
  color: #fff;
  background: url("https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg") 
    center/cover no-repeat;
  
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(46, 125, 50, 0.55);
  }

  > * { position: relative; z-index: 1; }

  h1 { font-size: 2.5rem; font-weight: 600; line-height: 1.3; margin-bottom: 1.2rem; animation: ${fadeIn} 1s ease-out; }
  p { font-size: 1.2rem; margin-bottom: 1.5rem; animation: ${slideIn} 1s ease-out; }

  @media (max-width: 768px) { h1 { font-size: 1.8rem; } p { font-size: 1rem; } }
`;

const Button = styled(Link)`
  display: inline-block;
  background: #fff;
  color: #2e7d32;
  font-weight: 600;
  border-radius: 8px;
  padding: 0.9em 2.2em;
  text-decoration: none;
  transition: background 0.25s, transform 0.25s;

  &:hover { background: #c5e1a5; transform: scale(1.07); }
`;

// 🌿 Features Section
const Features = styled.section`
  padding: 4rem 6%;
  text-align: center;
  background: linear-gradient(to right, #f9fff7, #f1f8e9);
`;

const FeatureIntro = styled.p`
  max-width: 700px;
  margin: 0 auto;
  color: #5d6335;
  font-size: 1rem;
  line-height: 1.6;
`;

const FeatureCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(260px,1fr));
  gap: 1.8rem;
  margin-top: 2.5rem;
`;

const FeatureCard = styled.div`
  background: #fff;
  padding: 1.8rem;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.07);
  border-left: 6px solid #93b832;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  opacity: 0;
  transform: translateY(40px);
  
  ${({ isVisible }) =>
    isVisible &&
    css`
      animation: ${fadeIn} 1s ease-out forwards;
    `}

  &:hover { transform: translateY(-8px); box-shadow: 0 8px 20px rgba(0,0,0,0.12); }
  
  h3 { color: #2e7d32; margin-bottom: 0.6em; }
  p { color: #5d6335; font-size: 0.95rem; }
`;

// 🌿 About Us Section
const AboutUs = styled.section`
  padding: 4rem 6%;
  background: #fdfdf8;
  text-align: center;

  h2 {
    font-size: 2rem;
    color: #2e7d32;
    margin-bottom: 1rem;
    opacity: 0;
    transition: opacity 0.8s ease, transform 0.8s ease;
    transform: translateY(25px);
  }

  div {
    max-width: 750px;
    margin: 1.5rem auto 0 auto;
    text-align: left;
    background: rgba(255, 255, 255, 0.85);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  }

  p {
    font-size: 1rem;
    line-height: 1.8;
    color: #5d6335;
    margin-bottom: 1rem;
    opacity: 0;
    transition: opacity 0.8s ease, transform 0.8s ease;
    transform: translateY(25px);
  }

  .visible { opacity: 1; transform: translateY(0); }
`;

export default function AyurSutraLandingPage() {
  const [visible, setVisible] = useState({ cards: [], about: [] });
  const cardRefs = useRef([]);
  const aboutRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = cardRefs.current.indexOf(entry.target);
            if (cardIndex !== -1) {
              setVisible((prev) => ({
                ...prev,
                cards: [...new Set([...prev.cards, cardIndex])],
              }));
            }
            const aboutIndex = aboutRefs.current.indexOf(entry.target);
            if (aboutIndex !== -1) {
              setVisible((prev) => ({
                ...prev,
                about: [...new Set([...prev.about, aboutIndex])],
              }));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => ref && observer.observe(ref));
    aboutRefs.current.forEach((ref) => ref && observer.observe(ref));

    return () => {
      cardRefs.current.forEach((ref) => ref && observer.unobserve(ref));
      aboutRefs.current.forEach((ref) => ref && observer.unobserve(ref));
    };
  }, []);

  const features = [
    { title: "🌱 Holistic Care", desc: "Manage Panchakarma therapies with an integrated scheduling system tailored for Ayurveda practitioners." },
    { title: "📊 Patient Dashboard", desc: "Patients can view session history, progress charts, and personalized recommendations." },
    { title: "💡 Smart Reminders", desc: "Stay consistent with therapy through intelligent reminders and daily wellness tips." },
    { title: "🌍 Digital Ayurveda", desc: "Digitally empowering Ayurveda clinics while keeping the traditional essence intact." },
    { title: "🧘 Guided Lifestyle", desc: "Incorporate yoga and meditation suggestions into therapy for complete well-being." },
    { title: "📱 Mobile Friendly", desc: "Access AyurSutra anywhere—patients and doctors can stay connected on the go." },
  ];

  const aboutText = [
    "Ayursutra is a premier wellness center dedicated to promoting holistic health and inner balance through a range of specialized therapy sessions. Our mission is to create a serene environment where the mind, body, and spirit can rejuvenate, allowing individuals to experience true relaxation and mental clarity.",
    "At Ayursutra, we offer a diverse selection of therapies designed to release tension, alleviate stress, and restore muscular harmony. Our signature Panchkarma sessions focus on detoxification and revitalization, while Shirodhara therapies provide soothing oil treatments that calm the nervous system and improve mental focus. Abhyanga massage sessions target deep muscle relaxation, enhance circulation, and promote overall vitality.",
    "Every therapy at Ayursutra is conducted by experienced practitioners who tailor each session to meet the unique needs of every client. Beyond physical relaxation, Ayursutra emphasizes mental well-being, helping clients reduce anxiety, improve sleep quality, and enhance cognitive performance. Experience the harmony of mind and body at Ayursutra, where wellness is an art and relaxation is a science.",
  ];

  return (
    <Container>
      {/* Hero */}
      <Hero>
        <p>Empowering Ayurveda practitioners with digital tools that blend tradition and technology</p>
        <h1>
          AYURSUTRA: PANCHAKARMA <br />
          PATIENT MANAGEMENT & <br />
          THERAPY SCHEDULING MADE SIMPLE
        </h1>
        <Button to="/PanchakarmaFeatures">LEARN MORE</Button>
      </Hero>

      {/* Features */}
      <Features>
        <h2 style={{ color: "#2e7d32", marginBottom: "1rem" }}>Why Choose AyurSutra?</h2>
        <FeatureIntro>
          AyurSutra bridges the gap between traditional Ayurvedic wisdom and modern technology.  
          Our system not only helps manage therapies but also enhances patient engagement,  
          ensuring holistic care that continues beyond the treatment room.
        </FeatureIntro>
        <FeatureCards>
          {features.map((f, index) => (
            <FeatureCard
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              isVisible={visible.cards.includes(index)}
            >
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </FeatureCard>
          ))}
        </FeatureCards>
      </Features>

      {/* About Us Section */}
      <AboutUs>
        <h2 ref={(el) => (aboutRefs.current[0] = el)} className={visible.about.includes(0) ? "visible" : ""}>
          About Ayursutra
        </h2>
        <div>
          {aboutText.map((para, i) => (
            <p
              key={i}
              ref={(el) => (aboutRefs.current[i + 1] = el)}
              className={visible.about.includes(i + 1) ? "visible" : ""}
            >
              {para}
            </p>
          ))}
        </div>
      </AboutUs>
    </Container>
  );
}
