import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Instagram,
  Linkedin,
  Envelope,
  ArrowRight
} from "react-bootstrap-icons";
import signature from "../assets/signature.png";

function Contact() {
  return (
    <div className="contact-page">
      <Navbar />

      <main className="contact-content">
        <div className="contact-grid">

          {/* Personal introduction */}
          <section className="contact-intro">

            <p className="contact-handwritten">
              Don't be a stranger...
            </p>

            <h1>
              Let's create something together<span>.</span>
            </h1>

            <p className="contact-description">
              I'm always open to new design opportunities,
              creative collaborations and interesting conversations.
              I'd love to hear from you!
            </p>

            <div className="contact-info">
              <p>Based in Limerick, Ireland</p>

              <p className="contact-availability">
                <span className="availability-dot"></span>
                Open to new opportunities
              </p>

              <img
                src={signature}
                alt="Eva O'Connor handwritten signature"
                className="contact-signature"
              />
            </div>

          </section>

          {/* Contact methods */}
          <section className="contact-card" aria-label="Contact links">

            <a
              className="contact-method contact-method--email"
              href="mailto:evaoconnor66@gmail.com"
            >
              <Envelope size={28} className="contact-icon" aria-hidden="true" />

              <div className="contact-method-text">
                <h3>Drop me an email</h3>
                <p>evaoconnor66@gmail.com</p>
              </div>

              <ArrowRight className="contact-arrow" aria-hidden="true" />
            </a>

            <a
              className="contact-method contact-method--linkedin"
              href="https://www.linkedin.com/in/evaoconnor66/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={28} className="contact-icon" aria-hidden="true" />

              <div className="contact-method-text">
                <h3>LinkedIn</h3>
                <p>Let's connect</p>
              </div>

              <ArrowRight className="contact-arrow" aria-hidden="true" />
            </a>

            <a
              className="contact-method contact-method--instagram"
              href="https://www.instagram.com/evas_innovations/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={28} className="contact-icon" aria-hidden="true" />

              <div className="contact-method-text">
                <h3>Instagram</h3>
                <p>Follow my creative work</p>
              </div>

              <ArrowRight className="contact-arrow" aria-hidden="true" />
            </a>

          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;
