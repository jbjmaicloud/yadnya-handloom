import React, { useState } from "react";
import "./Contact.css";
import emailjs from "emailjs-com";

const Contact = () => {
  const [status, setStatus] = useState(""); // success | error

  // Function to show custom popup
  const showPopup = (type, message) => {
    const popup = document.createElement("div");
    popup.className = `custom-popup ${type}`;
    popup.textContent = message;

    document.body.appendChild(popup);

    // Hide after 3 seconds
    setTimeout(() => {
      popup.classList.add("hide");
      setTimeout(() => document.body.removeChild(popup), 500);
    }, 3000);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const name = e.target.from_name.value.trim();
    const email = e.target.from_email.value.trim();

    // Name validation: only letters and spaces
    const nameRegex = /^[A-Za-z ]+$/;
    if (!nameRegex.test(name)) {
      setStatus("error");
      showPopup("error", "Name can only contain letters and spaces.");
      return;
    }

    // Email validation: stricter TLDs
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|co|co\.in|in|edu|gov)$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      showPopup("error", "Please enter a valid email address with a proper domain (e.g., example@gmail.com).");
      return;
    }

    // Send email via EmailJS
    emailjs
      .sendForm(
        "service_ggld56y",
        "template_6sgahnn",
        e.target,
        "nPyhASoQHuhThYfNJ"
      )
      .then(() => {
        setStatus("success");
        showPopup("success", "Message sent successfully!");
        setTimeout(() => setStatus(""), 3000);
      })
      .catch(() => {
        setStatus("error");
        showPopup("error", "Something went wrong. Please try again.");
        setTimeout(() => setStatus(""), 3000);
      });

    e.target.reset();
  };

  return (
    <section className="contact">

      {/* Header */}
      <div className="contact-header">
        <span className="contact-tag">Contact Us</span>
        <h1 className="contact-title">
          Get in Touch with <span>Yadnya Handloom</span>
        </h1>
        <p className="contact-text">
          Visit our store or contact us for <b>Pure Silk Handloom Sarees</b>
        </p>
      </div>

      {/* Body: Cards + Map */}
      <div className="contact-body">

        {/* Left: Cards */}
        <div className="contact-left">
          <div className="contact-grid">
            <div className="contact-card">
              <div className="icon">📍</div>
              <h3>Address</h3>
              <p>Ratnagiri, Maharashtra – 415612</p>
            </div>

            <div className="contact-card">
              <div className="icon">📞</div>
              <h3>Phone</h3>
              <a href="tel:+917720089312">+91 7720089312</a>
            </div>

            <div className="contact-card">
              <div className="icon">💬</div>
              <h3>WhatsApp</h3>
              <a href="https://wa.me/917720089312">Chat With Us</a>
            </div>

            <div className="contact-card">
              <div className="icon">✉</div>
              <h3>Email</h3>
             <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=yadnyahandlooms@gmail.com"
  target="_blank"
  rel="noreferrer"
>
  yadnyahandlooms@gmail.com
</a>
            </div>
          </div>
        </div>

        {/* Right: Map */}
        <div className="contact-right">
          <iframe
            title="Ratnagiri Map"
            src="https://maps.google.com/maps?q=Ratnagiri%20Maharashtra&output=embed"
            loading="lazy"
          ></iframe>
        </div>

      </div>

      {/* Form */}
      <div className="contact-form-section">
        <div className="contact-form">
          <h2>Send Enquiry</h2>
          <h4>
            We’d love to hear from you – connect with us for timeless elegance
          </h4>

          <form onSubmit={sendEmail}>
            <div className="form-row">
              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                onKeyPress={(e) => {
                  const char = String.fromCharCode(e.which);
                  if (!/^[A-Za-z ]+$/.test(char)) e.preventDefault();
                }}
                onPaste={(e) => {
                  const paste = e.clipboardData.getData("text");
                  if (!/^[A-Za-z ]+$/.test(paste)) e.preventDefault();
                }}
              />

              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
              />
            </div>

            <textarea
              name="message"
              placeholder="Your Message"
              required
            ></textarea>

            <button type="submit" className="form-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>

    </section>
  );
};

export default Contact;