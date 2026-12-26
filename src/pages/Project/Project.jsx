import { useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaKeyboard,
  FaLayerGroup,
  FaBookOpen,
  FaRocket,
  FaGraduationCap,
  FaFilm,
  FaCalendarAlt,
} from "react-icons/fa";
import BlurText from "../../components/reactbits/BlurText";
import SpotlightCard from "../../components/reactbits/SpotlightCard";
import "./Project.css";

const projects = [
  {
    title: "KaijuTyper",
    category: "Web App",
    desc: "Aplikasi typing test interaktif bertema Kaiju yang dibangun dengan TypeScript untuk melatih kecepatan dan akurasi mengetik.",
    skills: ["TypeScript", "React", "Vercel"],
    github: "https://github.com/AinurRaftuzzaki/KaijuTyper",
    demo: "https://kaiju-typer.vercel.app",
    preview: {
      icon: <FaKeyboard />,
      accent: "#22d3ee",
      tag: "kaiju-typer.vercel.app",
      lines: ["94 WPM  •  98% ACC", "const speed = focus();"],
    },
  },
  {
    title: "Portfolio",
    category: "UI & Motion",
    desc: "Personal portfolio modern berbasis React & Vite dengan komponen interaktif React Bits, live GitHub stats, dan integrasi EmailJS.",
    skills: ["React", "Vite", "React Bits", "EmailJS"],
    github: "https://github.com/AinurRaftuzzaki/Portfolio",
    demo: "#hero",
    preview: {
      icon: <FaLayerGroup />,
      accent: "#10b981",
      tag: "<Z/> zaki.dev",
      lines: ["DotGrid • Spotlight", "Dark Obsidian UI"],
    },
  },
  {
    title: "Kieera Library",
    category: "Frontend",
    desc: "Proyek library berbasis TypeScript dengan struktur komponen modular, clean UI, dan manajemen koleksi yang rapi.",
    skills: ["TypeScript", "Frontend", "UI Design"],
    github: "https://github.com/AinurRaftuzzaki/Kieera-Library",
    demo: null,
    preview: {
      icon: <FaBookOpen />,
      accent: "#38bdf8",
      tag: "kieera-library",
      lines: ["import { UI } from 'kieera'", "Modular • Typed"],
    },
  },
  {
    title: "Hackathon",
    category: "Web App",
    desc: "Aplikasi web kolaboratif yang dikembangkan dalam ajang Hackathon untuk menyelesaikan permasalahan nyata secara cepat dan terukur.",
    skills: ["React", "Node.js", "REST API"],
    github: "https://github.com/AinurRaftuzzaki?tab=repositories",
    demo: null,
    preview: {
      icon: <FaRocket />,
      accent: "#22d3ee",
      tag: "team-hackathon",
      lines: ["48h Sprint Build", "API • Realtime Sync"],
    },
  },
  {
    title: "Study Hub",
    category: "Frontend",
    desc: "Platform pusat belajar dan manajemen materi kuliah yang membantu mahasiswa mengorganisir catatan, tugas, dan jadwal belajar.",
    skills: ["JavaScript", "CSS", "Web App"],
    github: "https://github.com/AinurRaftuzzaki?tab=repositories",
    demo: null,
    preview: {
      icon: <FaGraduationCap />,
      accent: "#10b981",
      tag: "study-hub",
      lines: ["Notes • Tasks • Schedule", "Student Workspace"],
    },
  },
  {
    title: "KieeraFest",
    category: "Web App",
    desc: "Website festival & event interaktif berbasis TypeScript dengan tampilan modern untuk eksplorasi acara, jadwal, dan informasi tiket.",
    skills: ["TypeScript", "React", "Vercel"],
    github: "https://github.com/AinurRaftuzzaki/KieeraFest",
    demo: "https://kieera-fest.vercel.app",
    preview: {
      icon: <FaCalendarAlt />,
      accent: "#22d3ee",
      tag: "kieera-fest.vercel.app",
      lines: ["Festival • Lineup • Tickets", "Interactive Event Web"],
    },
  },
  {
    title: "Bioskopia",
    category: "Web App",
    desc: "Aplikasi web pemesanan & eksplorasi film bioskop berbasis TypeScript dengan pemilihan kursi dan jadwal tayang.",
    skills: ["TypeScript", "Frontend", "UI Design"],
    github: "https://github.com/AinurRaftuzzaki/Bioskopia",
    demo: null,
    preview: {
      icon: <FaFilm />,
      accent: "#10b981",
      tag: "bioskopia",
      lines: ["Now Showing • Seat Map", "Cinema Booking UI"],
    },
  },
];

const categories = ["All", "Web App", "Frontend", "UI & Motion"];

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
          <BlurText
            as="h2"
            text="Featured Projects."
            className="section-heading"
          />
        </div>

        <div
          className="project-filters"
          role="tablist"
          aria-label="Filter projects"
        >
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
            <div
              className="project-thumb project-thumb--mockup"
              style={{ "--card-accent": project.preview.accent }}
            >
              <div className="mockup-grid-bg" aria-hidden="true" />
              <div className="mockup-window">
                <div className="mockup-bar">
                  <span className="mockup-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="mockup-url">{project.preview.tag}</span>
                </div>
                <div className="mockup-content">
                  <div className="mockup-icon">{project.preview.icon}</div>
                  <div className="mockup-lines">
                    <span>{project.preview.lines[0]}</span>
                    <small>{project.preview.lines[1]}</small>
                  </div>
                </div>
              </div>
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
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  <FaGithub /> GitHub
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target={
                      project.demo.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      project.demo.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                    className="project-btn project-btn--accent"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
