import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaNodeJs,
  FaJava,
} from "react-icons/fa";
import {
  SiUnity,
  SiTailwindcss,
  SiFirebase,
  SiMongodb,
  SiExpress,
  SiMysql,
  SiPhp,
} from "react-icons/si";
import BlurText from "../../components/reactbits/BlurText";
import "./Skills.css";

const rowOne = [
  { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
  { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
  { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E" },
  { name: "React", icon: <FaReact />, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4" },
  { name: "Figma", icon: <FaFigma />, color: "#F24E1E" },
  { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
  { name: "GitHub", icon: <FaGithub />, color: "#F1F5F9" },
];

const rowTwo = [
  { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
  { name: "Express", icon: <SiExpress />, color: "#F1F5F9" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
  { name: "PHP", icon: <SiPhp />, color: "#777BB4" },
  { name: "Java", icon: <FaJava />, color: "#ED8B00" },
  { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28" },
  { name: "Unity", icon: <SiUnity />, color: "#F1F5F9" },
];

function MarqueeRow({ items, reverse = false }) {
  const repeated = [...items, ...items];
  return (
    <div className="marquee-row">
      <div className={`marquee-track ${reverse ? "marquee-track--reverse" : ""}`}>
        {repeated.map((skill, idx) => (
          <div className="skill-pill" key={`${skill.name}-${idx}`}>
            <span className="skill-pill-icon" style={{ color: skill.color }}>
              {skill.icon}
            </span>
            <span className="skill-pill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="section-wrapper skills-section" id="skills">
      <div className="section-header">
        <span className="section-kicker">02 / Tech Stack</span>
        <BlurText as="h2" text="Tools & Technologies I Build With." className="section-heading" />
        <p className="section-subtitle">
          Kombinasi teknologi frontend modern, backend API, dan desain UI untuk
          membangun aplikasi yang solid.
        </p>
      </div>

      <div className="skills-marquee-container">
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </div>
    </section>
  );
}

export default Skills;
