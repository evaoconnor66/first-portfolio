import NosNua from "../case-studies/NosNua";
import Nuvair from "../case-studies/Nuvair";
import Equia from "../case-studies/Equia";
import PhotographicSeries from "../case-studies/PhotographicSeries";
import ClickIntoTheMoment from "../case-studies/ClickIntoTheMoment";
import Align from "../case-studies/Align";
import PhysicalComputing from "../case-studies/PhysicalComputing";
import Eve from "../case-studies/Eve";
import { Link, useParams } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projects } from "../data/projects";



function ProjectDetail() {
  // Gets the project ID from the website URL
  const { id } = useParams();
// Finds the project that matches the ID in the URL
const project = projects.find((project) => project.id === id);
  // Shows a message if the project cannot be found
  if (!project) {
    return <p>Project not found.</p>;
  }

  return (

    <div className="project-detail-page" data-project={project.id} key={project.id}>
{/* puts my reusable navbar on the project page */}
<Navbar />

<main className="project-detail-content">
{/* introduces the individual project */}

{/* Allows visitors to return to the main projects page */}
<Link to="/projects" className="back-to-projects">
  ← Back to Projects
</Link>

{/* Introduces the selected portfolio project */}
<section className={`project-detail-intro ${
  project.id === "equia" ? "equia-project-intro" : ""
}`}>

  {/* Displays the completion year and project type */}
  <p className="project-details">
    {project.date.slice(0, 4)} | {project.type}
  </p>

  {/* Displays the project title */}
  <h1>{project.title}</h1>

  {/* Displays the project introduction */}
  <p>
    {project.id === "equia"
      ? "Early insight for better equine care."
      : project.description}
  </p>

</section>

{/* displays the video for Click Into the Moment */}
{/* All other projects continue displaying their original cover images */}

{/* Hides the main cover image on the photography project only */}
{project.id !== "photography-series" && (

<div className={`project-detail-image ${
  project.id === "equia" ? "equia-project-cover" : ""
}`}>
  {project.id === "click-into-the-moment" ? (

    // Shows the video instead of the cover image
    <video
      className="project-video"
      controls
      playsInline
      poster={project.image}
    >
      <source
        src={`${import.meta.env.BASE_URL}videos/click-into-the-moment.mp4`}
        type="video/mp4"
      />
      Your browser does not support video playback.
    </video>

  ) : project.image ? (

// Shows the cover image for every other project
<img
  src={project.image}
  alt={`${project.title} project cover`}
  className={`project-cover-image ${
    project.id === "nos-nua" ? "project-detail-portrait" : ""
  }`}
/>

  ) : (
    "Image Placeholder"
  )}
</div>
)}


{/* Displays the Nós-Nua case study only on the Nós-Nua page */}
{project.id === "nos-nua" && <NosNua />}





{/* Displays the NUVAIR case study only on the NUVAIR page */}
{project.id === "nuvair" && <Nuvair />}

{/*============================================
shows the content for my equia 
============================================*/}

{/* Displays the Equia case study only on the Equia page */}
{project.id === "equia" && <Equia />}

{/*============================================
shows the content for my photography project
============================================*/}

{/* Displays extra content only for my Photographic Series project */}
{project.id === "photography-series" && <PhotographicSeries />}

{/*============================================
shows the content for my video production 
============================================*/}


{/* Displays my video production project only on its own page */}
{project.id === "click-into-the-moment" && <ClickIntoTheMoment />}

{/* Displays the Align case study only on the Align page */}
{project.id === "align" && <Align />}

{/* Displays the Physical Computing case study */}
{project.id === "physical-computing" && <PhysicalComputing />}
{project.id === "eve" && <Eve />}
</main>

{/* puts my reusable footer at the bottom of the project page */}
<Footer />
    </div>
  );
}

export default ProjectDetail;