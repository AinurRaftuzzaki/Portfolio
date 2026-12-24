import { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import BlurText from "../../components/reactbits/BlurText";
import SpotlightCard from "../../components/reactbits/SpotlightCard";
import "./Project.css";

import img1 from "../../assets/images/Cleveroad.jpg";
import img2 from "../../assets/images/Capture d'écran 2025-10-22 182207.png";
import img3 from "../../assets/images/Weather Forecast Dashboard.jpg";
import img4 from "../../assets/images/WordPress dashboard design concept.jpg";
import img5 from "../../assets/images/Game Dashboard Design.jpg";
import img6 from "../../assets/images/Task manager app.jpg";

const projects = [
  {
    title: "E-Commerce Website",
    category: "Frontend",
    img: img1,
    desc: "Modern online store with product filtering, cart, and payment system.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Portfolio Website",
    category: "UI & Motion",
    img: img2,
    desc: "Personal portfolio to showcase my design and coding projects.",
    skills: ["HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Weather App",
    category: "Web App",
    img: img3,
    desc: "Responsive app showing real-time weather data using API integration.",
    skills: ["HTML", "CSS", "API"],
  },
  {
    title: "Blog Website",
    category: "Frontend",
    img: img4,
    desc: "Clean and simple blogging platform with markdown support.",
    skills: ["HTML", "Tailwind", "JavaScript"],
  },
  {
    title: "Game Landing Page",
    category: "UI & Motion",
    img: img5,
    desc: "Landing page for a game with animations and parallax effects.",
    skills: ["HTML", "CSS", "GSAP"],
  },
  {
    title: "Task Manager",
    category: "Web App",
    img: img6,
    desc: "Task tracking web app with CRUD features and clean UI.",
    skills: ["HTML", "CSS", "JS"],
  },
];

const categories = ["All", "Frontend", "UI & Motion", "Web App"];

export default function Project() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="section-wrapper project-section" id="project">
      <div className="project-header-row">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <span className="section-kicker">03 / Selected Work</span>
          <BlurText as="h2" text="Featured Projects." className="section-heading" />
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filtered.map((project) => (
          <SpotlightCard className="project-card" key={project.title}>
            <div className="project-thumb">
              <img src={project.img} alt={project.title} loading="lazy" />
              <span className="project-category-badge">{project.category}</span>
            </div>

            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>

              <div className="project-skills">
                {project.skills.map((skill) => (
                  <span className="project-skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href="https://github.com/AinurRaftuzzaki"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  <FaGithub /> GitHub
                </a>
                <a href="#contact" className="project-btn project-btn--accent">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
