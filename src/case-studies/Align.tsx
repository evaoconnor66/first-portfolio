
export default function Align() {

return (
  <>
    {/* Project information */}
    <div className="project-quick-info equia-project-info">
      <div className="project-info-item">
        <span>My Role</span>
        <p>Product &amp; Interaction Designer</p>
      </div>

      <div className="project-info-item">
        <span>Project Type</span>
        <p>MSc Interaction &amp; Experience Design</p>
      </div>

      <div className="project-info-item">
        <span>Year</span>
        <p>2026</p>
      </div>

      <div className="project-info-item">
        <span>Duration</span>
        <p>Autumn Semester</p>
      </div>

      <div className="project-info-item">
        <span>Project Development</span>
        <p>Collaborative concept &amp; individual redesign</p>
      </div>

      <div className="project-info-item">
        <span>Deliverables</span>
        <p>Physical prototype, functional application &amp; product visualisation</p>
      </div>
    </div>

    <section className="project-process align-process">

      {/* 01 Design Challenge */}
      <section className="equia-sense-section align-overview">
        <span className="project-section-label">
          <span className="equia-heading-number">01</span> THE CHALLENGE
        </span>

        <h2>Making focus feel more manageable.</h2>

        <div className="align-intro-grid">
          <div>
            <p>
              Managing multiple tasks, competing priorities and
              digital distractions can make it difficult to
              decide where to begin and maintain focus throughout
              the working day.
            </p>

            <p>
              Align explores how a connected physical and digital
              experience could support task organisation,
              prioritisation and focused working, reducing the
              need to continually navigate between different
              productivity tools.
            </p>

            <p>
              The project developed from an initial collaborative
              design concept into an individual evaluation,
              redesign and prototyping project.
            </p>
          </div>

          <div className="align-brand-intro">
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-logo.svg`}
              alt="Align brand identity"
            />
          </div>
        </div>

        <div className="align-system-grid">
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-lifestyle-close.png`}
              alt="Align physical Focus Hub in a working environment"
              loading="lazy"
            />

            <figcaption>
              <h3>The Focus Hub</h3>
              <p>
                A dedicated physical interface for viewing tasks,
                managing focus sessions and interacting with
                everyday priorities.
              </p>
            </figcaption>
          </figure>

          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-dashboard-preview.png`}
              alt="Align desktop application dashboard"
              loading="lazy"
            />

            <figcaption>
              <h3>The desktop application</h3>
              <p>
                A functional digital workspace for planning,
                organising tasks and supporting the transition
                into focused work.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 02 Research and Project Origins */}
      <section className="equia-sense-section align-origins">
        <span className="project-section-label">
          <span className="equia-heading-number">02</span> RESEARCH &amp; ORIGINS
        </span>

        <h2>From tangible tasks to connected experiences.</h2>

        <p>
          Align originated from the Flip Task Board, a collaborative
          project developed with Aaron King. The original concept
          explored how tangible interactions, visual task
          organisation and a companion application could support
          everyday productivity.
        </p>

        <p>
          This initial design provided the foundation for my
          individual evaluation and redesign, allowing me to
          reconsider the relationship between the physical
          product and its digital experience.
        </p>

        <details className="align-expandable">
          <summary>
            Explore the original group project
          </summary>

          <div className="align-expandable-content">
            <div className="align-gallery-two">
              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/align/align-original-concept.png`}
                  alt="Original Flip Task Board concept sketch"
                  loading="lazy"
                />
                <figcaption>
                  Original collaborative concept.
                </figcaption>
              </figure>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/align/align-original-prototype.png`}
                  alt="Physical Flip Task Board prototype"
                  loading="lazy"
                />
                <figcaption>
                  Initial physical prototype.
                </figcaption>
              </figure>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/align/align-original-interaction.png`}
                  alt="Exploration of tangible task interactions"
                  loading="lazy"
                />
                <figcaption>
                  Exploration of physical task interactions.
                </figcaption>
              </figure>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/align/align-original-app.png`}
                  alt="Original green companion application interface"
                  loading="lazy"
                />
                <figcaption>
                  Original companion application concept.
                </figcaption>
              </figure>
            </div>

            <p className="align-credit">
              The Flip Task Board was developed collaboratively
              by Eva O'Connor and Aaron King. The following
              evaluation, redesign and development of Align
              represent my individual project work.
            </p>
          </div>
        </details>
      </section>

      {/* 03 Evaluation and Concept Development */}
      <section className="equia-sense-section align-development">
        <span className="project-section-label">
          <span className="equia-heading-number">03</span> EVALUATION &amp; REDESIGN
        </span>

        <h2>Reconsidering the experience.</h2>

        <p>
          Rather than simply refining the appearance of the
          original concept, I evaluated how its physical and
          digital interactions supported the intended experience.
          This informed a new set of design requirements and
          alternative directions for development.
        </p>

        <div className="align-principles-grid">
          <div>
            <span className="equia-research-key">01</span>
            <h3>Reduce complexity</h3>
            <p>
              Simplify interactions and avoid introducing
              unnecessary steps into everyday task management.
            </p>
          </div>

          <div>
            <span className="equia-research-key">02</span>
            <h3>Support prioritisation</h3>
            <p>
              Help users identify what requires their attention
              without presenting every task at once.
            </p>
          </div>

          <div>
            <span className="equia-research-key">03</span>
            <h3>Encourage focused working</h3>
            <p>
              Create a clearer transition between planning
              activities and completing individual tasks.
            </p>
          </div>

          <div>
            <span className="equia-research-key">04</span>
            <h3>Connect the experience</h3>
            <p>
              Establish complementary roles for the physical
              device and desktop application.
            </p>
          </div>
        </div>

        <details className="align-expandable">
          <summary>
            Explore the evaluation and design requirements
          </summary>

          <div className="align-expandable-content">
            <div className="align-gallery-two">
              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/align/align-critical-evaluation.png`}
                  alt="Critical evaluation of the original design"
                  loading="lazy"
                />
                <figcaption>
                  Critical evaluation of the original concept.
                </figcaption>
              </figure>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/align/align-design-requirements.png`}
                  alt="Design requirements established through evaluation"
                  loading="lazy"
                />
                <figcaption>
                  Design requirements informing the redesign.
                </figcaption>
              </figure>
            </div>
          </div>
        </details>

        <h3 className="align-subheading">
          Exploring alternative directions.
        </h3>

        <p>
          Through concept sketching and comparative evaluation,
          I explored two alternative directions: the Focus Hub
          and the Focus Workspace. Both investigated different
          ways of connecting physical interactions with digital
          task management.
        </p>

        <div className="align-gallery-two">
          {["01", "02", "03", "04"].map((number) => (
            <figure key={number}>
              <img
                src={`${import.meta.env.BASE_URL}images/align/align-concept-${number}.jpg`}
                alt={`Align concept exploration sketch ${number}`}
                loading="lazy"
              />
            </figure>
          ))}
        </div>

        <div className="align-concept-comparison">
          <div>
            <span className="align-concept-score">88/100</span>
            <h3>Focus Hub</h3>
            <p>
              A dedicated physical interface supporting
              individual tasks and focused working.
            </p>
          </div>

          <div>
            <span className="align-concept-score">82/100</span>
            <h3>Focus Workspace</h3>
            <p>
              An alternative direction exploring a broader
              workspace management experience.
            </p>
          </div>
        </div>

        <p>
          The comparative concept evaluation informed the
          selection of the Focus Hub as the primary direction
          for further development.
        </p>
      </section>

      {/* 04 Physical Product Development */}
      <section className="equia-sense-section align-physical">
        <span className="project-section-label">
          <span className="equia-heading-number">04</span> PHYSICAL PRODUCT DESIGN
        </span>

        <h2>Designing a dedicated space for focus.</h2>

        <p>
          The physical device was developed as a compact
          desktop product that complements the digital
          workspace. Its form, interface and physical controls
          were designed around quick, deliberate interactions
          without requiring continuous engagement with a
          computer screen.
        </p>

        <h3 className="align-subheading">
          Form and interaction development.
        </h3>

        <div className="align-gallery-three">
          {["01", "02", "03"].map((number) => (
            <figure key={number}>
              <img
                src={`${import.meta.env.BASE_URL}images/align/align-development-${number}.jpg`}
                alt={`Align physical product development sketch ${number}`}
                loading="lazy"
              />
            </figure>
          ))}
        </div>

        <p className="align-caption">
          Exploring product form, screen positioning,
          physical controls and interaction sequences.
        </p>

        <div className="align-feature-layout">
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-render-01.png`}
              alt="Final Align Focus Hub product visualisation"
              loading="lazy"
            />
          </figure>

          <div className="align-feature-list">
            <div>
              <span className="equia-research-key">
                01 DEDICATED DISPLAY
              </span>
              <p>
                Presents relevant task information, schedules
                and focus session feedback.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                02 ROTARY DIAL
              </span>
              <p>
                Provides a tangible method of adjusting
                focus session duration.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                03 TASK COMPLETION
              </span>
              <p>
                A dedicated physical button creates a
                deliberate interaction for completing tasks.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                04 DESKTOP FORM
              </span>
              <p>
                An angled, compact enclosure designed
                to sit within an everyday working environment.
              </p>
            </div>
          </div>
        </div>

        <h3 className="align-subheading">
          From CAD to physical prototype.
        </h3>

        <p>
          I developed the enclosure and physical controls
          through CAD modelling, form refinement and physical
          prototyping. A laser-cut MDF model allowed me to
          explore the scale, positioning and interaction
          of the proposed device.
        </p>

        <div className="align-gallery-three">
          {["01", "02", "final"].map((number) => (
            <figure key={number}>
              <img
                src={`${import.meta.env.BASE_URL}images/align/align-cad-${number}.png`}
                alt={`Align CAD development ${number}`}
                loading="lazy"
              />
            </figure>
          ))}
        </div>

        <p className="align-caption">
          CAD development and refinement of the physical enclosure.
        </p>

        <details className="align-expandable">
          <summary>
            Explore physical construction and component development
          </summary>

          <div className="align-expandable-content">
            <div className="align-gallery-three">
              {[
                {
                  file: "align-construction-dial.jpeg",
                  caption: "Rotary dial construction."
                },
                {
                  file: "align-construction-panel.jpeg",
                  caption: "Front panel development."
                },
                {
                  file: "align-construction-assembly.jpeg",
                  caption: "Physical enclosure assembly."
                },
                {
                  file: "align-button-development.png",
                  caption: "Button development."
                },
                {
                  file: "align-model-development.png",
                  caption: "Physical model development."
                },
                {
                  file: "align-model-final.png",
                  caption: "Completed physical model."
                }
              ].map((item) => (
                <figure key={item.file}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/align/${item.file}`}
                    alt={item.caption}
                    loading="lazy"
                  />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </details>

        <h3 className="align-subheading">
          Exploring physical interaction.
        </h3>

        <div className="align-gallery-three">
          {[
            {
              file: "align-prototype-button.png",
              caption: "Task completion interaction."
            },
            {
              file: "align-prototype-dial.png",
              caption: "Focus timer adjustment."
            },
            {
              file: "align-prototype-schedule.png",
              caption: "Viewing scheduled tasks."
            }
          ].map((item) => (
            <figure key={item.file}>
              <img
                src={`${import.meta.env.BASE_URL}images/align/${item.file}`}
                alt={item.caption}
                loading="lazy"
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>

        <p className="align-caption">
          The physical prototype used printed interface
          inserts to demonstrate proposed interactions
          and screen states.
        </p>

        <details className="align-expandable">
          <summary>
            Explore the physical device interfaces
          </summary>

          <div className="align-expandable-content">
            <div className="align-gallery-three">
              {[
                "schedule",
                "priority",
                "task",
                "breakdown",
                "suggestions",
                "timer",
                "focus",
                "completed",
                "group-completed"
              ].map((screen) => (
                <figure key={screen}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/align/align-interface-${screen}.png`}
                    alt={`Align physical device ${screen} interface`}
                    loading="lazy"
                  />
                  <figcaption>
                    {screen.replace(/-/g, " ")}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </details>
      </section>

      {/* 05 Digital Experience */}
      <section className="equia-sense-section align-digital">
        <span className="project-section-label">
          <span className="equia-heading-number">05</span> DIGITAL EXPERIENCE
        </span>

        <h2>Connecting planning with focused working.</h2>

        <p>
          Alongside the physical product, I designed and
          developed a functional desktop application.
          The digital experience supports task organisation,
          prioritisation, planning and focus sessions,
          establishing a complementary role to the
          proposed physical device.
        </p>

        <div className="align-gallery-two align-digital-development">
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-app-sketch.jpg`}
              alt="Early Align application interaction sketches"
              loading="lazy"
            />
            <figcaption>
              Early digital interaction exploration.
            </figcaption>
          </figure>

          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-dashboard-preview.png`}
              alt="Developed Align desktop application interface"
              loading="lazy"
            />
            <figcaption>
              Developed desktop application.
            </figcaption>
          </figure>
        </div>

        <h3 className="align-subheading">
          Designing the core interactions.
        </h3>

        <div className="align-video-grid">
          {[
            {
              file: "dashboard",
              title: "Dashboard & prioritisation",
              description:
                "A central workspace for reviewing tasks, identifying priorities and deciding what to work on next."
            },
            {
              file: "task-breakdown",
              title: "AI-assisted task breakdown",
              description:
                "An interaction designed to help users approach larger tasks through smaller, more manageable steps."
            },
            {
              file: "device-handoff",
              title: "Focus & device handoff",
              description:
                "Exploring the transition from desktop task management to a dedicated physical focus experience."
            },
            {
              file: "focus-widget",
              title: "Floating focus widget",
              description:
                "A compact interface designed to keep relevant task and session information visible while working."
            }
          ].map((item) => (
            <article className="align-video-item" key={item.file}>
              <video
                controls
                playsInline
                preload="none"
                poster={`${import.meta.env.BASE_URL}images/align/align-${item.file}-preview.png`}
                aria-label={item.title}
              >
                <source
                  src={`${import.meta.env.BASE_URL}videos/align/align-${item.file}.mp4`}
                  type="video/mp4"
                />
              </video>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <details className="align-expandable">
          <summary>
            Explore more application interactions
          </summary>

          <div className="align-expandable-content">
            <div className="align-video-grid">
              {[
                {
                  file: "onboarding",
                  title: "Onboarding",
                  description:
                    "Introducing users to the Align experience."
                },
                {
                  file: "synchronisation",
                  title: "Synchronisation",
                  description:
                    "Demonstrating the proposed relationship between the desktop application and physical device."
                },
                {
                  file: "supporting-information",
                  title: "Supporting information",
                  description:
                    "Keeping additional information accessible within the task management experience."
                },
                {
                  file: "calendar",
                  title: "Calendar planning",
                  description:
                    "Organising tasks within a broader planning and scheduling experience."
                }
              ].map((item) => (
                <article className="align-video-item" key={item.file}>
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={`${import.meta.env.BASE_URL}images/align/align-${item.file}-preview.png`}
                    aria-label={item.title}
                  >
                    <source
                      src={`${import.meta.env.BASE_URL}videos/align/align-${item.file}.mp4`}
                      type="video/mp4"
                    />
                  </video>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </details>

        <p className="align-caption">
          Screen recordings of the developed desktop application.
          Physical device connectivity is presented as a
          proposed interaction rather than a fully implemented
          hardware integration.
        </p>
      </section>

      {/* 06 Testing and Refinement */}
      <section className="equia-sense-section align-testing">
        <span className="project-section-label">
          <span className="equia-heading-number">06</span> TESTING &amp; REFINEMENT
        </span>

        <h2>Developing through iteration.</h2>

        <p>
          Evaluation continued throughout the development
          process, informing refinements to both the physical
          product and digital experience. The desktop
          application progressed through two functional
          prototype versions, allowing interactions and
          functionality to be tested and refined.
        </p>

        <div className="align-testing-grid">
          <div>
            <span className="align-version">V1</span>
            <h3>Initial functional prototype</h3>
            <p className="align-version-date">
              2 December 2026
            </p>
            <p>
              Established the core application structure
              and provided a working foundation for
              evaluating the proposed digital experience.
            </p>
          </div>

          <div>
            <span className="align-version">V2</span>
            <h3>Refined functional prototype</h3>
            <p className="align-version-date">
              14 December 2026
            </p>
            <p>
              Developed the application further through
              iterative refinement, functional testing
              and improvements to the interaction experience.
            </p>
          </div>
        </div>

        <div className="align-testing-result">
          <div>
            <span className="align-testing-number">91/91</span>
            <h3>Functional checks passed</h3>
          </div>

          <p>
            The final application passed all recorded
            functional testing checks. These results
            demonstrate the tested functionality of
            the prototype rather than independently
            validated usability or long-term effectiveness.
          </p>
        </div>

        <details className="align-expandable">
          <summary>
            Explore evaluation results
          </summary>

          <div className="align-expandable-content">
            <figure className="align-evaluation-image">
              <img
                src={`${import.meta.env.BASE_URL}images/align/align-evaluation-results.png`}
                alt="Align project evaluation results"
                loading="lazy"
              />
              <figcaption>
                Supporting evaluation documentation.
              </figcaption>
            </figure>
          </div>
        </details>
      </section>

      {/* 07 Final Outcome */}
      <section className="equia-sense-section align-outcome">
        <span className="project-section-label">
          <span className="equia-heading-number">07</span> FINAL OUTCOME
        </span>

        <h2>One connected focus experience.</h2>

        <p>
          Align brings together physical product design,
          interaction design and functional application
          development within a cohesive experience.
          The final concept explores how dedicated
          physical interactions and a complementary
          digital workspace could support a more
          considered approach to everyday productivity.
        </p>

        <figure className="align-final-hero">
          <img
            src={`${import.meta.env.BASE_URL}images/align/align-lifestyle-close.png`}
            alt="Final Align Focus Hub visualised in its intended environment"
            loading="lazy"
          />
          <figcaption>
            Final product visualisation within a desktop environment.
          </figcaption>
        </figure>

        <div className="align-gallery-two">
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-render-02.png`}
              alt="Final Align product visualisation"
              loading="lazy"
            />
          </figure>

          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/align/align-render-03.png`}
              alt="Alternative view of the final Align Focus Hub"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="align-final-brand">
          <img
            src={`${import.meta.env.BASE_URL}images/align/align-logo.svg`}
            alt="Align"
            loading="lazy"
          />
        </div>
      </section>

      {/* 08 Reflection */}
      <section className="equia-sense-section align-reflection">
        <span className="project-section-label">
          <span className="equia-heading-number">08</span> REFLECTION
        </span>

        <h2>Designing beyond the physical product.</h2>

        <p>
          Align allowed me to build upon my background in
          product design while developing my understanding
          of interaction and experience design. The project
          challenged me to consider not only how a product
          looks and functions, but how it fits within a
          broader experience and supports everyday behaviour.
        </p>

        <div className="align-reflection-grid">
          <div>
            <h3>Design development</h3>
            <p>
              Bringing together physical prototyping,
              interface design and functional application
              development strengthened my ability to design
              across connected physical and digital touchpoints.
            </p>
          </div>

          <div>
            <h3>Future development</h3>
            <p>
              Further development would focus on functional
              hardware integration, extended user testing
              and evaluating the experience within real
              working environments.
            </p>
          </div>
        </div>
      </section>

    </section>
  </>
);
}
