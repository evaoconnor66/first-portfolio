export default function Align() {

return (
  <>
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
              src={`${import.meta.env.BASE_URL}images/align/align-dashboard-preview-clean.png`}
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

<p>I evaluated the original concept with five participants and compared recurring issues across sessions. Participants valued tangible interaction and visible tasks, but the findings highlighted problems with stability, navigation and feedback.</p><div className="align-findings"><h3>Recurring usability problems</h3><div className="align-finding"><span>Rotating panel stability</span><strong>3/5</strong></div><div className="align-finding"><span>Unclear onboarding and setup</span><strong>3/5</strong></div><div className="align-finding"><span>Insufficient system feedback</span><strong>3/5</strong></div><div className="align-finding"><span>Unclear task management controls</span><strong>3/5</strong></div><div className="align-finding"><span>Unclear physical and digital relationship</span><strong>3/5</strong></div><div className="align-finding"><span>Limited completion feedback</span><strong>3/5</strong></div></div><h3 className="align-subheading">Prioritised redesign requirements</h3><div className="align-requirements"><div><span className="equia-research-key">01</span><h3>Physical interaction &amp; safety</h3><p>Make physical controls safer and more controlled.</p></div><div><span className="equia-research-key">02</span><h3>App usability &amp; system feedback</h3><p>Clarify navigation and confirmation of actions.</p></div><div><span className="equia-research-key">03</span><h3>Task completion feedback</h3><p>Make completion clearer and more satisfying.</p></div><div><span className="equia-research-key">04</span><h3>Physical &amp; digital integration</h3><p>Give each interface a distinct purpose.</p></div><div><span className="equia-research-key">05</span><h3>Task management &amp; prioritisation</h3><p>Make tasks easier to select, organise and prioritise.</p></div></div><details className="align-expandable"><summary>Explore the original user evaluation</summary><div className="align-expandable-content"><figure><img src={`${import.meta.env.BASE_URL}images/align/align-evaluation-results-clean.png`} alt="Cross-participant analysis of the original Flip Task Board." loading="lazy" /><figcaption>Cross-participant analysis of the original Flip Task Board.</figcaption></figure></div></details>
        <h3 className="align-subheading">
          Exploring alternative directions
        </h3>

        <p>
          Through concept sketching and comparative evaluation,
          I explored two alternative directions: the Focus Hub
          and the Focus Workspace. Both investigated different
          ways of connecting physical interactions with digital
          task management.
        </p>

<div className="align-gallery-two align-selected-concepts"><figure><img src={`${import.meta.env.BASE_URL}images/align/align-concept-04.jpg`} alt="Selected Focus Hub concept." loading="lazy" /><figcaption>Selected Focus Hub concept.</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/align/align-development-01.jpg`} alt="Desktop workspace and focus widget concept." loading="lazy" /><figcaption>Desktop workspace and focus widget concept.</figcaption></figure></div><details className="align-expandable"><summary>Explore alternative concepts</summary><div className="align-expandable-content"><div className="align-gallery-two"><figure><img src={`${import.meta.env.BASE_URL}images/align/align-concept-01.jpg`} alt="Alternative physical concept 1." loading="lazy" /><figcaption>Alternative physical concept 1.</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/align/align-concept-02.jpg`} alt="Alternative physical concept 2." loading="lazy" /><figcaption>Alternative physical concept 2.</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/align/align-concept-03.jpg`} alt="Alternative physical concept 3." loading="lazy" /><figcaption>Alternative physical concept 3.</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/align/align-app-sketch.jpg`} alt="Earlier mobile application direction." loading="lazy" /><figcaption>Earlier mobile application direction.</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/align/align-development-03.jpg`} alt="Alternative lamp concept sketch." loading="lazy" /><figcaption>Alternative lamp concept.</figcaption></figure></div></div></details>        <div className="align-concept-comparison">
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
          From CAD to physical prototype
        </h3>

        <p>
          I developed the enclosure and physical controls
          through CAD modelling, form refinement and physical
          prototyping. A laser-cut MDF model allowed me to
          explore the scale, positioning and interaction
          of the proposed device.
        </p>

        <div className="align-gallery-three align-cad-gallery">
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
            <div className="align-gallery-two align-construction-gallery">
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
                  file: "align-model-development.png",
                  caption: "Physical model development."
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
          Exploring physical interaction
        </h3>

        <div className="align-gallery-three align-interaction-gallery">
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

<figure className="align-main-video"><video controls playsInline preload="none" poster={`${import.meta.env.BASE_URL}images/align/align-model-final.png`} aria-label="Physical prototype walkthrough."><source src={`${import.meta.env.BASE_URL}videos/align/align-physical-walkthrough.mp4`} type="video/mp4" /></video><figcaption>Physical prototype walkthrough.</figcaption></figure>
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
                    {screen.charAt(0).toUpperCase() + screen.slice(1).replace(/-/g, " ")}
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

<p>I developed a functional desktop application to support planning, task organisation and focused working. Moving away from the original mobile companion concept allowed the digital experience to sit within the environment where students already work.</p><figure><img src={`${import.meta.env.BASE_URL}images/align/align-dashboard-preview-clean.png`} alt="The developed desktop application and task management interface." loading="lazy" /><figcaption>The developed desktop application and task management interface.</figcaption></figure><div className="align-principles-grid"><div><h3>Planning &amp; prioritisation</h3><p>Organise scheduled and unscheduled tasks in one workspace.</p></div><div><h3>Task breakdown</h3><p>Explore AI-assisted suggestions for breaking larger tasks into manageable steps.</p></div><div><h3>Focus widget</h3><p>Keep task information and a focus timer accessible while working.</p></div><div><h3>Device handoff</h3><p>Demonstrate the intended transition between desktop planning and the physical device.</p></div></div><h3 className="align-subheading">See Align in action</h3><figure className="align-main-video"><video controls playsInline preload="none" poster={`${import.meta.env.BASE_URL}images/align/align-lifestyle-wide.png`} aria-label="Final project presentation and application demonstration."><source src={`${import.meta.env.BASE_URL}videos/align/align-final-presentation.mp4`} type="video/mp4" /></video><figcaption>Final project presentation and application demonstration.</figcaption></figure><details className="align-expandable"><summary>Explore individual application interactions</summary><div className="align-expandable-content"><div className="align-gallery-two"><figure><img src={`${import.meta.env.BASE_URL}images/align/align-calendar-preview-clean.png`} alt="Calendar planning." loading="lazy" /><figcaption>Calendar planning.</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/align/align-task-breakdown-preview-clean.png`} alt="Task breakdown." loading="lazy" /><figcaption>Task breakdown.</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}images/align/align-device-handoff-preview-clean.png`} alt="Proposed device handoff." loading="lazy" /><figcaption>Proposed device handoff.</figcaption></figure></div>
<h3 className="align-subheading">Floating focus widget</h3>
<p>Three adaptable widget states keep focus controls accessible while working in other applications.</p>

<div className="align-widget-gallery">
  <figure>
    <img src={`${import.meta.env.BASE_URL}images/align/align-widget-standard.png`} alt="Standard floating focus widget" loading="lazy" />
    <figcaption>Standard view.</figcaption>
  </figure>
  <figure>
    <img src={`${import.meta.env.BASE_URL}images/align/align-widget-expanded.png`} alt="Expanded floating focus widget" loading="lazy" />
    <figcaption>Expanded view.</figcaption>
  </figure>
  <figure>
    <img src={`${import.meta.env.BASE_URL}images/align/align-widget-minimised.png`} alt="Minimised floating focus widget" loading="lazy" />
    <figcaption>Minimised view.</figcaption>
  </figure>
</div>
</div></details><p className="align-caption">Physical device connectivity is proposed rather than a fully implemented hardware integration.</p>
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
