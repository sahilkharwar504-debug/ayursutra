// Footer.jsx
import React from "react";
import styled from "styled-components";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

// Styled Components
const FooterWrapper = styled.footer`
  background: linear-gradient(to right, #f1f8e9, #dcedc8);
  padding: 3rem 6% 2rem;
  color: #33691e;
  font-size: 0.95rem;
  border-top: 1px solid #c5e1a5;
  text-align: center;

  @media (max-width: 768px) {
    padding: 2rem 5% 1.5rem;
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
  text-align: left;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const FooterCol = styled.div`
  h4 {
    font-size: 1.1rem;
    margin-bottom: 1rem;
    color: #2e7d32;
  }
  p, a { 
    color: #5d6335; 
    font-size: 0.9rem; 
    line-height: 1.6; 
    text-decoration: none; 
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
  justify-content: flex-start;

  a {
    color: #558b2f;
    font-size: 1.3rem;
    transition: color 0.2s;
    &:hover { color: #2e7d32; }
  }

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const NewsletterForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  input {
    padding: 0.6rem;
    border: 1px solid #cdd8bb;
    border-radius: 5px;
    outline: none;
  }
  button {
    padding: 0.6rem;
    background: #558b2f;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background 0.2s;
    &:hover { background: #33691e; }
  }
`;

export default function Footer() {
  return (
    <FooterWrapper>
      <FooterGrid>
        <FooterCol>
          <h4>About AyurSutra</h4>
          <p>
            AyurSutra is a modern patient management platform built for Ayurveda
            clinics, enabling them to deliver effective care and simplify therapy
            scheduling.
          </p>
        </FooterCol>
        <FooterCol>
          <h4>Contact Us</h4>
          <p>📍 123 Herbal Lane, Green Valley, Kerala, India</p>
          <p>📧 contact@ayursutra.com</p>
          <p>📞 +91 98765 43210</p>
        </FooterCol>
        <FooterCol>
          <h4>Follow Us</h4>
          <Socials>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedin /></a>
          </Socials>
        </FooterCol>
        <FooterCol>
          <h4>Newsletter</h4>
          <NewsletterForm onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <button type="submit">Subscribe</button>
          </NewsletterForm>
        </FooterCol>
      </FooterGrid>
      <p>© {new Date().getFullYear()} AyurSutra. All Rights Reserved 🌿</p>
    </FooterWrapper>
  );
}
