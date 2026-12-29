import { Link, useParams } from "react-router";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectMetadata from "../components/ProjectMetadata";
import ProjectContents from "../components/ProjectContents";
import ProjectNavigation from "../components/ProjectNavigation";

import { getProjectById } from "../data/projects";
import { projectMetadata } from "../data/projectMetadata";
import { projectSections } from "../data/projectSections";

import Equia from "../case-studies/Equia";
import Align from "../case-studies/Align";
import PhysicalComputing from "../case-studies/PhysicalComputing";
import Eve from "../case-studies/Eve";
import ClickIntoTheMoment from "../case-studies/ClickIntoTheMoment";
import PhotographicSeries from "../case-studies/PhotographicSeries";
import NosNua from "../case-studies/NosNua";
import Nuvair from "../case-studies/Nuvair";

const caseStudies = {
  equia: Equia,
  align: Align,
  "physical-computing": PhysicalComputing,
  eve: Eve,
  "click-into-the-moment": ClickIntoTheMoment,
  "photography-series": PhotographicSeries,
  "nos-nua": NosNua,
  nuvair: Nuvair,
};

export default function ProjectDetail() {

  const { id } = useParams();

  const project = getProjectById(id ?? "");

  if (!project) {
    return (
      <div className="project-detail-page">
        <Navbar />

        <main className="project-detail-content">
          <h1>Project not found.</h1>

          <Link to="/projects" className="back-to-projects">
            Back to projects
          </Link>
        </main>

        <Footer />
      </div>
    );
  }

  const metadata = projectMetadata[project.id];

  const CaseStudy =
    caseStudies[project.id as keyof typeof caseStudies];

  const showHero = project.id !== "photography-series";

  const openingLayout = showHero
    ? metadata?.layout ?? "image-led"
    : "text-only";

  const introduction =
    project.id === "equia"
      ? "Early insight for better equine care."
      
      : project.id === "nuvair"
        ? "A sustainable dry powder inhaler concept for 2035, developed through a six-week collaborative design project at the University of Limerick in response to an industry brief set by Dolmen."
        : project.description;

  const hasContents =
    (projectSections[project.id]?.length ?? 0) > 0;

  return (
    <div
      className="project-detail-page"
      data-project={project.id}
      key={project.id}
    >

      <Navbar />

      <main className="project-detail-content">

        {/* PROJECT OPENING */}

        <header className="case-study-header">

          <Link
            to="/projects"
            className="back-to-projects"
          >
            Back to projects
          </Link>

          <div
            className={`case-study-opening case-study-opening--${openingLayout}`}
          >

            <div className="case-study-intro">

              {metadata?.annotation && (
                <p className="case-study-annotation">
                  {metadata.annotation}
                </p>
              )}

              <p className="case-study-discipline">
                {project.type}
              </p>

              <h1 className="case-study-title">
                {project.title}<span>.</span>
              </h1>

              <p className="case-study-description">
                {introduction}
              </p>

              {project.id === "nuvair" && (
                <div className="nuvair-collaboration">
                  <p>Industry collaboration</p>

                  <div className="nuvair-partner-logos">
                    <img
                      src={`${import.meta.env.BASE_URL}images/nuvair/ul-logo.jpg`}
                      alt="University of Limerick"
                    />

                    <span
                      className="nuvair-logo-divider"
                      aria-hidden="true"
                    />

                    <img
                      src={`${import.meta.env.BASE_URL}images/nuvair/dolmen-logo.jpg`}
                      alt="Dolmen"
                    />
                  </div>
                </div>
              )}


            </div>

            {showHero && (
            <div className="case-study-hero">

              {project.id === "click-into-the-moment" ? (

                <video
                  className="case-study-hero-video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={project.image}
                >
                  <source
                    src={`${import.meta.env.BASE_URL}videos/click-into-the-moment.mp4`}
                    type="video/mp4"
                  />

                  Your browser does not support video playback.

                </video>

              ) : (

                <img
                  src={project.image}
                  alt={`${project.title} project cover`}
                  className="case-study-hero-image"
                  loading="eager"
                  decoding="async"
                />

              )}

            </div>
            )}

          </div>

          <ProjectMetadata project={project} />

        </header>

        {/* CASE STUDY LAYOUT */}

        <div
          className={`case-study-layout ${
            hasContents ? "case-study-layout--with-sidebar" : ""
          }`}
        >

          {hasContents && (
            <ProjectContents
              key={project.id}
              projectId={project.id}
            />
          )}

          <div className="case-study-body">

            {CaseStudy && <CaseStudy />}

          </div>

        </div>

        <ProjectNavigation projectId={project.id} />

      </main>

      <Footer />

    </div>
  );
}