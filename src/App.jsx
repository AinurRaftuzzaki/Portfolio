import { useEffect, useState } from "react";
import {
  FaHome,
  FaUser,
  FaLayerGroup,
  FaFolderOpen,
  FaCogs,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

import Header from "./components/Header";
import ClickSpark from "./components/reactbits/ClickSpark";
import Dock from "./components/reactbits/Dock";

import Hero from "./pages/Hero/Hero";
import About from "./pages/About/About";
import Skills from "./pages/About/Skills";
import Project from "./pages/Project/Project";
import Services from "./pages/Services/Services";
import Github from "./pages/Github/Github";
import Contact from "./pages/Contact/Contact";
import Footer from "./pages/Footer/Footer";

const dockItems = [
  { id: "hero", label: "Home", icon: <FaHome /> },
  { id: "about", label: "About", icon: <FaUser /> },
  { id: "skills", label: "Tech Stack", icon: <FaLayerGroup /> },
  { id: "project", label: "Projects", icon: <FaFolderOpen /> },
  { id: "serv", label: "Services", icon: <FaCogs /> },
  { id: "github", label: "GitHub", icon: <FaGithub /> },
  { id: "contact", label: "Contact", icon: <FaEnvelope /> },
];

function App() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const sections = dockItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <ClickSpark sparkColor="#22d3ee" sparkSize={9} sparkRadius={20} sparkCount={8}>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Project />
        <Services />
        <Github />
        <Contact />
      </main>
      <Footer />
      <Dock items={dockItems} activeId={activeId} />
    </ClickSpark>
  );
}

export default App;
