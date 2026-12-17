import React, { useState } from "react";
import confetti from "canvas-confetti";
import { usePortfolio } from "../../context/PortfolioContext";
import { saveMessageDoc } from "../../firebase/services";
import { getSectionBgProps } from "../../constants/fallbackData";

export const ContactSection = () => {
  const { settings } = usePortfolio();
  const sectionBg = getSectionBgProps(settings.bgContact);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  const validate = () => {
    if (honeypot) return false;

    const now = Date.now();
    if (now - lastSubmitTime < 30000) {
      const waitSec = Math.ceil((30000 - (now - lastSubmitTime)) / 1000);
      setErrors({ form: `Please wait ${waitSec} seconds before sending another message.` });
      return false;
    }

    const errs = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || trimmedName.length < 3) {
      errs.name = "Name must be at least 3 characters";
    } else if (trimmedName.length > 100) {
      errs.name = "Name cannot exceed 100 characters";
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errs.email = "Enter a valid email address";
    } else if (trimmedEmail.length > 254) {
      errs.email = "Email cannot exceed 254 characters";
    }

    if (!trimmedMessage || trimmedMessage.length < 10) {
      errs.message = "Message must be at least 10 characters";
    } else if (trimmedMessage.length > 3000) {
      errs.message = "Message cannot exceed 3000 characters";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const now = Date.now();

    try {
      try {
        await saveMessageDoc({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim()
        });
      } catch (err) {
        console.warn("Firestore save notice:", err);
      }

      const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "6685fd8d-d317-4ea9-b4ca-f84c505d940c";
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            subject: `Portfolio Message from ${formData.name.trim()}`
          })
        });
      } catch (err) {
        console.warn("Web3Forms forward notice:", err);
      }

      setLastSubmitTime(now);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });

      setShowModal(true);
      setFormData({ name: "", email: "", message: "" });
      setErrors({});

      setTimeout(() => setShowModal(false), 3500);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className={sectionBg.className} style={sectionBg.style}>
        <div className="card-topbar">
          <div className="card-topbar-left">
            <span className="sq-badge" aria-hidden="true" />
            <span className="card-title-label">Contact</span>
            <span className="card-cmd">Let&apos;s work together</span>
          </div>
          <span className="card-meta-pill">Get in touch</span>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div>
                <h4>Phone</h4>
                <p id="dyn-phone">{settings.phone || "+91 9778106863"}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h4>Email</h4>
                <p id="dyn-email">{settings.email || "abdulrasheed5140@gmail.com"}</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h4>Location</h4>
                <p id="dyn-location">{settings.location || "Kerala, India"}</p>
              </div>
            </div>

            {settings.freelanceState !== "hidden" && (
              <div
                className={`availability-status ${
                  settings.freelanceState === "not_available" ? "not-available" : ""
                }`}
                id="dyn-freelance-container"
              >
                <div className="status-indicator"></div>
                <span id="dyn-freelance">
                  {settings.freelanceState === "not_available"
                    ? "Not available for freelance work"
                    : "Available for freelance work"}
                </span>
              </div>
            )}
          </div>

          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="company_website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              style={{ display: "none" }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className={`form-field ${errors.name ? "error" : ""}`}>
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Abdul Rasheed"
                required
                maxLength={100}
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name || errors.form) setErrors({ ...errors, name: "", form: "" });
                }}
              />
              {errors.name && <small className="error-msg">{errors.name}</small>}
            </div>

            <div className={`form-field ${errors.email ? "error" : ""}`}>
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                maxLength={254}
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email || errors.form) setErrors({ ...errors, email: "", form: "" });
                }}
              />
              {errors.email && <small className="error-msg">{errors.email}</small>}
            </div>

            <div className={`form-field ${errors.message ? "error" : ""}`}>
              <label htmlFor="contact-msg">Your Message</label>
              <textarea
                id="contact-msg"
                name="message"
                rows={4}
                placeholder="Tell me about your project or role..."
                required
                maxLength={3000}
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errors.message || errors.form) setErrors({ ...errors, message: "", form: "" });
                }}
              ></textarea>
              {errors.message && <small className="error-msg">{errors.message}</small>}
            </div>

            {errors.form && (
              <div className="error-msg" style={{ padding: "8px 10px", background: "rgba(248,113,113,0.1)", borderRadius: "6px" }}>
                {errors.form}
              </div>
            )}

            <button type="submit" className="btn btn-filled" disabled={isSubmitting}>
              <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </section>

      <div className={`success-modal ${showModal ? "show" : ""}`} id="successModal">
        <div className="modal-content">
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. I&apos;ll get back to you soon.</p>
        </div>
      </div>
    </>
  );
};
