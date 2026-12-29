import { Link } from "react-router";
import { useState } from "react";
import type { CSSProperties } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  sortedProjects,
  formatProjectDate,
} from "../data/projects";

/* =========================================
   PROJECT CATEGORIES
   ========================================= */

const categories = [
  "All Projects",
  "Product Design",
  "UX/UI & Interactive",
  "Visual & Creative",
];

/* =========================================
   PROJECTS PAGE
   ========================================= */

function Projects() {
  const [activeFilter, setActiveFilter] =
    useState("All Projects");

  const visibleProjects = sortedProjects.filter(
    (project) =>
      activeFilter === "All Projects" ||
      project.categories.includes(activeFilter)
  );

  return (
    <div className="projects-page">
      <Navbar />

      <main className="projects-content">

        {/* 01 PAGE INTRODUCTION */}

        <section className="projects-intro">
          <p className="projects-handwritten">
            A little bit of everything...
          </p>

          <h1>
            What I've Been Up To<span>.</span>
          </h1>
        </section>

        {/* 02 PROJECT FILTERS */}

        <div
          className="projects-category-filters"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`projects-filter ${
                activeFilter === category
                  ? "projects-filter-active"
                  : ""
              }`}
              aria-pressed={activeFilter === category}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-list-information">
          <p aria-live="polite">
            {visibleProjects.length}{" "}
            {visibleProjects.length === 1
              ? "project"
              : "projects"}
          </p>

          <p>Newest first</p>
        </div>

        {/* 03 EDITORIAL PROJECT LIST */}

        <section
          className="projects-editorial-list"
          aria-label="Portfolio projects"
        >
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className={`projects-editorial-item ${
                index % 2 !== 0
                  ? "projects-editorial-reverse"
                  : ""
              }`}
              style={
                {
                  "--card-accent": project.theme.primary,
                  "--card-light": project.theme.light,
                  "--card-highlight": project.theme.highlight,
                } as CSSProperties
              }
            >
              <Link
                to={`/projects/${project.id}`}
                className="projects-editorial-link"
              >

                {/* PROJECT IMAGE */}

                <div
                  className={`projects-editorial-image ${
                    project.id === "photography-series" ||
                    project.id === "nos-nua"
                      ? "projects-editorial-portrait"
                      : "projects-editorial-landscape"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} project cover`}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>

                {/* PROJECT INFORMATION */}

                <div className="projects-editorial-info">
                  <p className="projects-editorial-date">
                    {formatProjectDate(project.date)}
                    {" · "}
                    {project.duration}
                  </p>

                  {(project.id === "equia" || project.id === "nos-nua") && (
                    <p className="projects-editorial-note">
                      {project.id === "equia"
                        ? "Final year design project"
                        : "Industry placement"}
                    </p>
                  )}

                  <h2>
                    {project.title}
                    <span>.</span>
                  </h2>

                  <p className="projects-editorial-type">
                    {project.type}
                  </p>

                  <span className="projects-view-button">
                    View project
                  </span>
                </div>

              </Link>
            </article>
          ))}
        </section>

        {visibleProjects.length === 0 && (
          <p className="projects-empty">
            No projects in this category yet.
          </p>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default Projects;