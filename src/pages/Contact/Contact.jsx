import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheck,
  FaCopy,
} from "react-icons/fa";
import BlurText from "../../components/reactbits/BlurText";
import SpotlightCard from "../../components/reactbits/SpotlightCard";
import Magnet from "../../components/reactbits/Magnet";
import "./Contact.css";

function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("ainurraftuzaki@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message:
          "EmailJS belum dikonfigurasi di .env. Silakan isi VITE_EMAILJS_* terlebih dahulu.",
      });
      return;
    }

    setStatus({ type: "loading", message: "Mengirim pesan..." });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "ainurraftuzaki@gmail.com",
        },
        { publicKey }
      );

      setStatus({
        type: "success",
        message: "Pesan berhasil terkirim ke email saya!",
      });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus({ type: "idle", message: "" }), 5000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus({
        type: "error",
        message:
          "Gagal mengirim pesan. Coba lagi atau klik alamat email di samping.",
      });
    }
  };

  return (
    <section className="section-wrapper contact-section" id="contact">
      <div className="section-header">
        <span className="section-kicker">06 / Contact</span>
        <BlurText
          as="h2"
          text="Let's Build Something Together."
          className="section-heading"
        />
      </div>

      <div className="contact-grid">
        <SpotlightCard className="contact-info-card">
          <h3>Get In Touch</h3>
          <p className="contact-lead">
            Tertarik berkolaborasi, punya proyek web, atau sekadar ingin
            berdiskusi? Jangan ragu untuk menghubungi saya.
          </p>

          <div className="contact-items">
            <div className="contact-item">
              <a
                href="mailto:ainurraftuzaki@gmail.com"
                className="contact-item-link"
                title="Kirim email langsung"
              >
                <span className="contact-icon-wrap">
                  <FaEnvelope />
                </span>
                <div className="contact-item-text">
                  <span className="contact-item-label">Email</span>
                  <span className="contact-item-val">
                    ainurraftuzaki@gmail.com
                  </span>
                </div>
              </a>
              <button
                type="button"
                className="copy-badge-btn"
                onClick={handleCopyEmail}
                title="Copy email"
                aria-label="Copy email address"
              >
                {copied ? <FaCheck /> : <FaCopy />}
              </button>
            </div>

            <div className="contact-item">
              <span className="contact-icon-wrap">
                <FaPhone />
              </span>
              <div className="contact-item-text">
                <span className="contact-item-label">Phone / WhatsApp</span>
                <span className="contact-item-val">+62 813 5260 2516</span>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon-wrap">
                <FaMapMarkerAlt />
              </span>
              <div className="contact-item-text">
                <span className="contact-item-label">Location</span>
                <span className="contact-item-val">Indonesia</span>
              </div>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                placeholder="Ceritakan ide atau proyek yang ingin kamu bangun..."
                rows="5"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
              />
            </div>

            <div className="form-footer">
              <Magnet padding={40} magnetStrength={4}>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status.type === "loading"}
                >
                  <span>
                    {status.type === "loading" ? "Sending..." : "Send Message"}
                  </span>
                  <FaPaperPlane />
                </button>
              </Magnet>

              {status.message && (
                <span
                  className={`form-feedback ${
                    status.type === "error"
                      ? "form-feedback--error"
                      : "form-feedback--success"
                  }`}
                >
                  {status.message}
                </span>
              )}
            </div>
          </form>
        </SpotlightCard>
      </div>
    </section>
  );
}

export default Contact;
