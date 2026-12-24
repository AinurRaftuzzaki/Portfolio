import { useState, useEffect } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import ShinyText from "./reactbits/ShinyText";
import "./Header.css";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`topbar ${scrolled ? "topbar--scrolled" : ""}`}>
      <div className="topbar-inner">
        <a href="#hero" className="topbar-logo">
          <span className="logo-mark">&lt;Z/&gt;</span>
          <span className="logo-name">Zaki</span>
        </a>

        <div className="topbar-status">
          <span className="status-dot" />
          <ShinyText text="Open to projects & collab" speed={4.5} />
        </div>

        <ul className="topbar-socials">
          <li>
            <a
              href="https://github.com/AinurRaftuzzaki"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/ainur-raftuzzaki-4a09823a1/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/ainr_zky/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
