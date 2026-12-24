import { FaArrowRight, FaChevronDown } from "react-icons/fa";
import DotGrid from "../../components/reactbits/DotGrid";
import BlurText from "../../components/reactbits/BlurText";
import ShinyText from "../../components/reactbits/ShinyText";
import DecryptedText from "../../components/reactbits/DecryptedText";
import Magnet from "../../components/reactbits/Magnet";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <DotGrid
        dotSize={1.8}
        gap={30}
        baseColor="rgba(148, 163, 184, 0.2)"
        activeColor="#22d3ee"
        proximity={150}
      />

      <div className="hero-glow hero-glow--cyan" aria-hidden="true" />
      <div className="hero-glow hero-glow--emerald" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-badge">
          <span className="hero-badge-tag">Portfolio 2026</span>
          <ShinyText text="Ainur Raftuzzaki — CS Student" speed={4} />
        </div>

        <BlurText
          as="h1"
          text="Crafting Web Interfaces That Feel Alive."
          delay={80}
          direction="top"
          className="hero-title"
        />

        <p className="hero-role">
          <DecryptedText
            text="Frontend Developer • UI Engineer • Creative Coder"
            speed={28}
          />
        </p>

        <p className="hero-desc">
          Saya mengubah ide kreatif menjadi pengalaman web yang cepat, responsif,
          dan penuh detail interaksi—memadukan kode yang bersih dengan animasi
          modern.
        </p>

        <div className="hero-actions">
          <Magnet padding={50} magnetStrength={4}>
            <a href="#project" className="btn-primary">
              <span>Explore Projects</span>
              <FaArrowRight />
            </a>
          </Magnet>

          <Magnet padding={50} magnetStrength={4}>
            <a href="#contact" className="btn-secondary">
              Get In Touch
            </a>
          </Magnet>
        </div>

        <div className="hero-metrics">
          <div className="metric-item">
            <span className="metric-value">6+</span>
            <span className="metric-label">Featured Projects</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-item">
            <span className="metric-value">15+</span>
            <span className="metric-label">Tech &amp; Tools</span>
          </div>
          <div className="metric-divider" />
          <div className="metric-item">
            <span className="metric-value">100%</span>
            <span className="metric-label">Focus on UI &amp; UX</span>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll to About">
        <span>Scroll</span>
        <FaChevronDown />
      </a>
    </section>
  );
}
