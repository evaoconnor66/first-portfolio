import { Instagram, Linkedin, Envelope } from "react-bootstrap-icons";
import { useLocation } from "react-router";

function Footer() {
  const location = useLocation();
  const compact = location.pathname === "/contact";
  const isProject = location.pathname.startsWith("/projects/");

  return (
    <footer className={`footer ${compact ? "footer-compact" : ""} ${isProject ? "footer-project" : ""}`}>
      <div className="footer-inner">

        {!compact && (
          <div className="footer-contact">
            {!isProject && (
              <>
                <p className="footer-label">Get in touch</p>

                <p className="footer-intro">
                  Have something in mind?
                </p>
              </>
            )}

            <h2 className="footer-heading">
              Let's talk<span>.</span>
            </h2>

            <a
              href="mailto:evaoconnor66@gmail.com"
              className="footer-email"
            >
              evaoconnor66@gmail.com
            </a>
          </div>
        )}

        <div className="footer-bottom">
          <div className="footer-links">

            <a
              href="https://www.instagram.com/evas_innovations/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my design Instagram"
            >
              <Instagram size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/evaoconnor66/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              <Linkedin size={22} />
            </a>

            <a
              href="mailto:evaoconnor66@gmail.com"
              aria-label="Email me"
            >
              <Envelope size={22} />
            </a>

          </div>

          <p className="footer-copyright">
            © {new Date().getFullYear()} Eva O'Connor
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;