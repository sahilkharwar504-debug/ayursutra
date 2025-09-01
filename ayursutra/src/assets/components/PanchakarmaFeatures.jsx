import React from "react";

const features = [
  {
    title: "Vamana (Therapeutic Emesis)",
    desc: "A cleansing procedure eliminating toxins through controlled therapeutic vomiting. Effective for respiratory conditions, skin disorders, and digestive imbalances caused by Kapha dosha."
  },
  {
    title: "Virechana (Therapeutic Purgation)",
    desc: "A detoxification therapy using herbal purgatives to cleanse intestines and liver. Beneficial for acidity, liver disorders, and skin diseases caused by excess Pitta dosha."
  },
  {
    title: "Basti (Medicated Enema Therapy)",
    desc: "Focused on cleansing and nourishing the colon with herbal decoctions, oils, or ghee. Helps balance Vata dosha and treat arthritis, constipation, and neurological issues."
  },
  {
    title: "Nasya (Nasal Therapy)",
    desc: "Administration of herbal oils or powders through nasal passages. Beneficial for sinusitis, migraines, allergies, and mental clarity."
  },
  {
    title: "Raktamokshana (Blood Cleansing)",
    desc: "Purifies the blood, treats chronic skin conditions, gout, and inflammatory disorders while rejuvenating the body naturally."
  },
  {
    title: "Shirodhara (Oil Therapy for Mind)",
    desc: "A continuous stream of warm medicated oil over the forehead that soothes the nervous system, reduces anxiety, and improves sleep."
  },
  {
    title: "Abhyanga (Therapeutic Oil Massage)",
    desc: "A full-body massage with warm medicated oils to improve circulation, relieve stiffness, and promote deep rejuvenation."
  },
  {
    title: "Swedana (Herbal Steam Therapy)",
    desc: "Therapeutic steam bath after oil massage to expel toxins, reduce stiffness, and promote skin health."
  },
  {
    title: "Pizhichil (Oil Bath Therapy)",
    desc: "Warm medicated oil poured over the body with synchronized massage. Excellent for arthritis, neurological issues, and vitality."
  },
  {
    title: "Kati Basti (Lower Back Therapy)",
    desc: "Medicated oil pooled on lower back to relieve stiffness, sciatica, and strengthen the spine."
  }
];

export default function PanchakarmaFeatures() {
  return (
    <div className="features-wrapper">
      {/* inline CSS inside JSX */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Nunito:wght@400;600&display=swap');

        .features-wrapper {
          padding: 50px 20px;
          font-family: 'Nunito', sans-serif;
          background: linear-gradient(135deg, #edf4e2, #f9fff5, #f0f7e1);
          animation: bgShift 12s ease-in-out infinite alternate;
          min-height: 100vh;
        }

        @keyframes bgShift {
          0% { background: linear-gradient(135deg, #edf4e2, #f9fff5, #f0f7e1); }
          100% { background: linear-gradient(135deg, #e4f2d1, #f7fff0, #e9f8d8); }
        }

        .features-wrapper h1 {
          font-family: 'Playfair Display', serif;
          font-weight: 600;
          font-size: 2.5rem;
          text-align: center;
          color: #3d4f20;
          margin-bottom: 2rem;
          animation: fadeInDown 1s ease;
        }

        .intro {
          max-width: 800px;
          margin: 0 auto 3rem;
          font-size: 1rem;
          text-align: center;
          color: #555;
          animation: fadeIn 1.5s ease;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 25px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .card {
          background: #fff;
          border-radius: 15px;
          padding: 20px;
          box-shadow: 0 6px 14px rgba(0,0,0,0.1);
          border: 1px solid #dce7c8;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          opacity: 0;
          transform: translateY(30px);
          animation: slideUp 1s ease forwards;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 18px rgba(0,0,0,0.12);
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          color: #2e4215;
          margin-bottom: 10px;
          font-weight: 600;
        }

        .section-desc {
          font-size: 0.95rem;
          color: #555;
        }

        @keyframes fadeIn {
          from {opacity: 0;}
          to {opacity: 1;}
        }

        @keyframes fadeInDown {
          from {opacity: 0; transform: translateY(-20px);}
          to {opacity: 1; transform: translateY(0);}
        }

        @keyframes slideUp {
          to {opacity: 1; transform: translateY(0);}
        }
      `}</style>

      <h1>🌿 Our Panchakarma Features for Complete Healing</h1>

      <p className="intro">
        The Features of AyurSutra combine traditional Panchakarma wisdom with modern technology 
        to offer holistic wellness. From cleansing therapies like <strong>Vamana, Virechana, and Basti</strong> 
        to rejuvenating treatments such as <strong>Shirodhara, Abhyanga, and Swedana</strong>, each feature 
        is designed to detoxify, revitalize, and restore balance. <br /><br />
        Patients can book sessions with ease, track progress in real time, and receive automated 
        reminders for pre- and post-care. By integrating technology into Panchakarma, we make 
        wellness not just authentic but also effortless and reliable.
      </p>

      <div className="features-grid">
        {features.map((f, i) => (
          <div key={i} className="card">
            <div className="section-title">{f.title}</div>
            <div className="section-desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
