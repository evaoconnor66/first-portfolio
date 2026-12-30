
import { NavLink, Link, useLocation } from "react-router";
import { useEffect, useState } from "react";

const navigationLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/contact", label: "Contact" },
];

function Navbar() {
  const location = useLocation();

  return <NavbarContent key={location.pathname} />;
}

function NavbarContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(
    () => window.scrollY > 80
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="portfolio-nav-wrapper">
      <header
        className={`portfolio-nav ${
          isScrolled ? "portfolio-nav-scrolled" : ""
        } ${menuOpen ? "portfolio-nav-menu-open" : ""}`}
      >
        <Link
          to="/"
          className="portfolio-nav-logo"
          onClick={() => setMenuOpen(false)}
          aria-label="Eva O'Connor — Home"
        >
          Eva O'Connor
          <span>.</span>
        </Link>

        <button
          className="portfolio-nav-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          id="portfolio-navigation"
          aria-label="Main navigation"
          className={`portfolio-nav-links ${
            menuOpen ? "portfolio-nav-links-open" : ""
          }`}
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `portfolio-nav-link ${
                  isActive ? "portfolio-nav-link-active" : ""
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
    </div>
  );
}

export default Navbar;
