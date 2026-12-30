import { Link } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Headshot from "../assets/Headshot-optimized.png";
import { homepageProjects } from "../data/projects";
import type { Project } from "../data/projects";

/* =========================================
   REUSABLE PROJECT PREVIEW
   ========================================= */

function HomeProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article
      className={`home-work-card ${
        featured ? "home-work-featured" : ""
      }`}
    >
      <Link
        to={`/projects/${project.id}`}
        className="home-work-link"
      >
        <div className="home-work-image">
          <img
            src={project.image}
            alt={`${project.title} project cover`}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="home-work-info">
          {featured && (
            <p className="home-featured-note">
              Final year design project
            </p>
          )}

          <h3>
            {project.title}
            {featured && (
              <span className="home-featured-dot">.</span>
            )}
          </h3>

          <p>{project.type}</p>

          {featured && (
            <>
              <p className="home-featured-date">
                2025–2026 · 6 months
              </p>

              <span className="home-button home-button-dark">
                View project
              </span>
            </>
          )}
        </div>
      </Link>
    </article>
  );
}

/* =========================================
   HOMEPAGE
   ========================================= */

function Home() {
  const [featuredProject, ...otherProjects] = homepageProjects;

  function scrollToWork() {
    document
      .getElementById("selected-work")
      ?.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
        block: "start",
      });
  }

  return (
    <div className="home-page">
      <Navbar />

      <main>
        {/* 01 HERO */}

        <section className="home-hero">
          <div className="home-hero-inner">
            <div className="home-hero-content">
              <p className="home-hero-greeting">
                Hey, I'm
              </p>

              <h1 className="home-hero-name">
                <span className="home-first-name">
                  EVA
                </span>

                <span className="home-last-name">
                  O'CONNOR
                  <span className="home-name-dot">.</span>
                </span>
              </h1>

              <p className="home-hero-role">
                Product &amp; Interaction Designer
              </p>

              <button
                type="button"
                className="home-button home-button-dark"
                onClick={scrollToWork}
              >
                Explore my work
              </button>
            </div>

            <div className="home-portrait-area">
              <figure className="home-polaroid">
                <span
                  className="home-polaroid-tape"
                  aria-hidden="true"
                />

                <div className="home-polaroid-image">
                  <img
                    src={Headshot}
                    alt="Portrait of Eva O'Connor"
                    fetchPriority="high"
                  />
                </div>

                <figcaption>
                  nice to meet you!
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 02 BEYOND THE PORTFOLIO */}

        <section className="home-about-strip">
          <div className="home-about-inner">
            <div className="home-about-heading">
              <p className="home-about-note">
                A little more about me...
              </p>

              <h2>
                Beyond the{" "}
                <span>portfolio.</span>
              </h2>
            </div>

            <Link
              to="/about"
              className="home-button home-button-blue"
            >
              Get to know me
            </Link>
          </div>
        </section>

        {/* 03 SELECTED WORK */}

        <section
          className="home-selected-work"
          id="selected-work"
        >
          <div className="home-work-heading">
            <h2>
              Selected Work<span>.</span>
            </h2>
          </div>

          {featuredProject && (
            <HomeProjectCard
              project={featuredProject}
              featured
            />
          )}

          <div className="home-work-grid">
            {otherProjects.map((project) => (
              <HomeProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>

          <div className="home-more-projects">
            <Link
              to="/projects"
              className="home-button home-button-outline"
            >
              View more projects
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;