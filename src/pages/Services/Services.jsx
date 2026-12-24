import { FaCode, FaPalette, FaLaptopCode } from "react-icons/fa";
import BlurText from "../../components/reactbits/BlurText";
import SpotlightCard from "../../components/reactbits/SpotlightCard";
import "./Services.css";

const services = [
  {
    num: "01",
    title: "Frontend Development",
    icon: <FaCode />,
    desc: "Mengembangkan situs web modern dan interaktif menggunakan React, Next.js, JavaScript, HTML, dan CSS, serta didukung integrasi Node.js, PHP, dan MySQL.",
  },
  {
    num: "02",
    title: "UI Design",
    icon: <FaPalette />,
    desc: "Merancang antarmuka pengguna yang bersih, estetis, dan intuitif dengan fokus utama pada kenyamanan serta kemudahan penggunaan (usability).",
  },
  {
    num: "03",
    title: "Web Applications",
    icon: <FaLaptopCode />,
    desc: "Membangun aplikasi web modern dengan fitur dinamis, performa yang responsif, dan pengalaman pengguna yang mulus.",
  },
];

function Services() {
  return (
    <section className="section-wrapper services-section" id="serv">
      <div className="section-header">
        <span className="section-kicker">04 / What I Do</span>
        <BlurText as="h2" text="Services & Capabilities." className="section-heading" />
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <SpotlightCard className="service-card" key={service.num}>
            <div className="service-top">
              <div className="service-icon-box">{service.icon}</div>
              <span className="service-num">{service.num}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

export default Services;
