import type { Project } from "../data/projects";
import { projectMetadata } from "../data/projectMetadata";

type ProjectMetadataProps = {
  project: Project;
};

export default function ProjectMetadata({
  project,
}: ProjectMetadataProps) {

  const metadata = projectMetadata[project.id];

  if (!metadata) return null;

  const items = [
    metadata.focus,
    {
      label: "Project Type",
      value: metadata.projectType,
    },
    {
      label: "Project Period",
      value: project.period,
    },
    {
      label: "Duration",
      value: project.duration,
    },
    metadata.tools,
    {
      label: "Deliverables",
      value: metadata.deliverables,
    },
  ];

  return (
    <dl className="case-study-metadata">

      {items.map(({ label, value }) => (
        <div
          className="case-study-metadata-item"
          key={label}
        >
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}

    </dl>
  );
}