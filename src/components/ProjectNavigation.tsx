import { Link } from "react-router";
import { sortedProjects, type Project } from "../data/projects";
import "./ProjectNavigation.css";

type ProjectNavigationProps = {
  projectId: string;
};

function ProjectNavigationCard({
  project,
  direction,
}: {
  project: Project;
  direction: "previous" | "next";
}) {
  const previous = direction === "previous";

  return (
    <Link
      to={`/projects/${project.id}`}
      className={`project-nav-card project-nav-card--${direction}`}
      aria-label={`${previous ? "Previous" : "Next"} project: ${project.title}`}
    >
      <div className="project-nav-label">
        {previous && <span aria-hidden="true">←</span>}

        <span>
          {previous ? "Previous project" : "Next project"}
        </span>

        {!previous && <span aria-hidden="true">→</span>}
      </div>

      <div className="project-nav-image">
        <div
          className="project-nav-cover"
          style={{
            backgroundImage: `url("${project.image}")`,
            backgroundColor: "#FFFFFF",
          }}
          aria-hidden="true"
        />
      </div>

      <div className="project-nav-information">
        <h3>
          {project.title}
          <span style={{ color: project.theme.primary }}>.</span>
        </h3>

        <p>{project.type}</p>
      </div>
    </Link>
  );
}

export default function ProjectNavigation({
  projectId,
}: ProjectNavigationProps) {
  const index = sortedProjects.findIndex(
    (project) => project.id === projectId
  );

  const total = sortedProjects.length;

  if (index === -1 || total < 2) {
    return null;
  }

  const previousProject =
    sortedProjects[(index - 1 + total) % total];

  const nextProject =
    sortedProjects[(index + 1) % total];

  return (
    <nav
      className="project-navigation"
      aria-label="Explore other projects"
    >
      <div className="project-navigation-grid">
        <ProjectNavigationCard
          project={previousProject}
          direction="previous"
        />

        <ProjectNavigationCard
          project={nextProject}
          direction="next"
        />
      </div>

      <div className="project-navigation-all">
        <Link to="/projects">
          View all projects
        </Link>
      </div>
    </nav>
  );
}
