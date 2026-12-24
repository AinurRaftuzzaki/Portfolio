import { useState } from "react";
import { FaCode, FaGraduationCap, FaLightbulb, FaSyncAlt } from "react-icons/fa";
import BlurText from "../../components/reactbits/BlurText";
import SpotlightCard from "../../components/reactbits/SpotlightCard";
import "./About.css";

function About() {
  const [flip, setFlip] = useState(false);

  return (
    <section className="section-wrapper about-section" id="about">
      <div className="section-header">
        <span className="section-kicker">01 / About Me</span>
        <BlurText as="h2" text="Developer with a Designer's Eye." className="section-heading" />
      </div>

      <div className="about-grid">
        <div
          className="photo-card"
          onClick={() => setFlip(!flip)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setFlip(!flip);
          }}
          aria-label="Flip profile photo"
        >
          <div className={`photo-inner ${flip ? "flip" : ""}`}>
            <div className="photo-front">
              <img src="img3.png" alt="Zaki portrait front" />
            </div>
            <div className="photo-back">
              <img src="img4.png" alt="Zaki portrait alternate" />
            </div>
          </div>
          <span className="photo-hint">
            <FaSyncAlt /> Click to flip
          </span>
        </div>

        <div className="about-details">
          <SpotlightCard className="about-bio-card">
            <p className="about-bio-text">
              Hai, saya <strong>Zaki (Ainur Raftuzzaki)</strong>! Saya seorang
              Frontend Developer dan mahasiswa Ilmu Komputer yang senang mengubah
              ide kreatif menjadi antarmuka web yang interaktif, cepat, dan
              nyaman digunakan.
            </p>
            <p className="about-bio-text">
              Bagi saya, menulis kode yang bersih, menambahkan animasi yang
              halus, serta mengeksplorasi teknologi baru adalah kunci untuk
              menghadirkan karya digital yang tidak hanya indah dipandang,
              tetapi juga solutif secara teknis.
            </p>
          </SpotlightCard>

          <div className="about-highlights">
            <SpotlightCard className="highlight-card">
              <FaCode className="highlight-icon" />
              <h4>Clean Architecture</h4>
              <p>Modular React components &amp; maintainable CSS.</p>
            </SpotlightCard>

            <SpotlightCard className="highlight-card">
              <FaGraduationCap className="highlight-icon" />
              <h4>CS Student</h4>
              <p>Strong foundation in algorithms &amp; web systems.</p>
            </SpotlightCard>

            <SpotlightCard className="highlight-card">
              <FaLightbulb className="highlight-icon" />
              <h4>Motion &amp; UX</h4>
              <p>Smooth micro-interactions that elevate usability.</p>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
