const imageBase = `${import.meta.env.BASE_URL}images/click-into-the-moment/`;

export default function ClickIntoTheMoment() {
  const contributions = [
    "Creative direction",
    "Scriptwriting & scene planning",
    "Directing & filming",
    "Analogue photography",
    "Production coordination",
    "Group report preparation",
  ];

  const photographs = [
    { file: "film-photo-03.jpg", alt: "Friends posing in a café" },
    { file: "film-photo-01.jpg", alt: "Friends sharing a drink" },
    { file: "film-photo-02.jpg", alt: "Friends together at the Treaty Stone" },
    { file: "film-photo-04.jpg", alt: "Friends enjoying food together" },
  ];

  return (
    <section className="project-process click-process">
      {/* 01 Creative direction */}
      <section className="equia-sense-section click-section">
        <span className="project-section-label">
          <span className="equia-heading-number">01</span> CREATIVE DIRECTION
        </span>
        <h2>Capturing moments, not perfection<span className="click-accent">.</span></h2>
        <div className="click-split click-concept">
          <div>
            <p>
              The brief was to create a promotional film for a product of our
              choice. We selected the Easypix 35mm camera, using the emotional
              appeal of analogue photography rather than a conventional product demonstration.
            </p>
            <p>
              Our group developed a story about an international student looking
              back on her time in Limerick. The film explores friendship and
              nostalgia through everyday moments captured on camera.
            </p>
          </div>
          <figure>
            <img src={imageBase + "concept-development.jpg"} alt="Initial brainstorming around the Easypix camera and its audience" loading="lazy" />
            <figcaption>Early concept exploration and audience considerations.</figcaption>
          </figure>
        </div>
      </section>

      {/* 02 My contribution */}
      <section className="equia-sense-section click-section">
        <span className="project-section-label">
          <span className="equia-heading-number">02</span> MY CONTRIBUTION
        </span>
        <h2>Bringing the story to life<span className="click-accent">.</span></h2>
        <p>
          As director and scriptwriter, I helped shape the creative direction,
          wrote and organised the final script, and directed scenes during
          filming. I also supplied the Easypix camera, arranged the development
          of our film photographs and led preparation of the group production report.
        </p>
        <ol className="click-contribution-list">
          {contributions.map((item, index) => (
            <li key={item}>
              <span className="click-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
        <p className="click-caption">
          A collaborative project in which our group developed the concept,
          filmed the advertisement and brought the individual contributions together.
        </p>
      </section>

      {/* 03 Pre-production */}
      <section className="equia-sense-section click-section">
        <span className="project-section-label">
          <span className="equia-heading-number">03</span> PRE-PRODUCTION
        </span>
        <h2>From concept to storyboard<span className="click-accent">.</span></h2>
        <div className="click-split click-planning">
          <div>
            <p>
              We explored several narrative directions, including a grandmother
              sharing old photographs and friends spending a day together.
              The selected concept became a sequence of memories from the
              student's time in Limerick.
            </p>
            <p>
              I translated the group's ideas into the final script, describing
              actions, camera shots and transitions. Our storyboard provided
              a visual reference for the sequence and the role of the camera in each scene.
            </p>
            <p>
              Although some shots were adapted during filming, this planning
              helped maintain a coherent storyline and visual continuity.
            </p>
          </div>
          <figure>
            <img src={imageBase + "storyboard.jpg"} alt="Hand-drawn storyboard showing planned shots around Limerick" loading="lazy" />
            <figcaption>Storyboard illustrated by a group member as part of our collaborative pre-production process.</figcaption>
          </figure>
        </div>
      </section>

      {/* 04 Production */}
      <section className="equia-sense-section click-section">
        <span className="project-section-label">
          <span className="equia-heading-number">04</span> PRODUCTION
        </span>
        <h2>Filming the experience<span className="click-accent">.</span></h2>
        <div className="click-split click-production">
          <figure>
            <img src={imageBase + "behind-the-scenes.jpg"} alt="Behind the scenes of filming in Limerick city centre" loading="lazy" />
            <figcaption>Behind the scenes during the city-centre filming.</figcaption>
          </figure>
          <div>
            <p>
              Abby and Martina filmed the bedroom scenes separately, while I
              helped direct, film and appear in scenes around Limerick city centre,
              including the Treaty Stone, St Mary's Cathedral and the Milk Market.
            </p>
            <p>
              We used an iPhone 17 and tripod, adapting our planned shots to
              public locations, weather conditions and the movement of the group.
            </p>
            <h3>Maintaining continuity</h3>
            <p>
              Passing the film camera between characters required careful
              attention to perspective. We also worked with slightly expired
              film, so the photographic results could not be checked until development.
            </p>
          </div>
        </div>
        <h3 className="click-subheading">Cinematography</h3>
        <div className="click-three-column">
          <div><h3>Wide shots</h3><p>Established the locations and grounded the story in Limerick.</p></div>
          <div><h3>Medium shots</h3><p>Captured the natural interactions between friends.</p></div>
          <div><h3>Close-ups</h3><p>Highlighted the camera and the act of taking a photograph.</p></div>
        </div>
      </section>

      {/* 05 Post-production */}
      <section className="equia-sense-section click-section">
        <span className="project-section-label">
          <span className="equia-heading-number">05</span> POST-PRODUCTION
        </span>
        <h2>Connecting film and photography<span className="click-accent">.</span></h2>
        <p>
          Our group edited the film in CapCut, using visual transitions and
          concise cuts to connect the present with the student's memories.
          Three techniques made the Easypix camera integral to the storytelling.
        </p>
        <div className="click-three-column">
          <div><h3>Lens transitions</h3><p>Zooming into and out of the camera lens connected the bedroom scenes with the flashback.</p></div>
          <div><h3>Freeze frames</h3><p>Live footage briefly froze before revealing the actual developed 35mm photograph.</p></div>
          <div><h3>Stop-motion ending</h3><p>Printed photographs surrounded the Easypix camera in the final product sequence.</p></div>
        </div>
        <h3 className="click-subheading">Sound design</h3>
        <p>
          Rather than using dialogue, we allowed the music, actions and photographs
          to tell the story. Shutter-click effects accompanied the transitions
          from digital footage to analogue photographs.
        </p>
        <details className="click-expandable">
          <summary>Explore soundtrack and sound design credits</summary>
          <div className="click-expandable-content">
            <p>
              Music: <a href="https://pixabay.com/music/upbeat-uplifting-acoustic-indie-folk-the-trip-112317/" target="_blank" rel="noopener noreferrer">The Trip</a> by Marat Mukhamadiev (MarkJuly), via Pixabay.
            </p>
            <p>
              Sound effect: <a href="https://pixabay.com/sound-effects/technology-shutter-click-2-494026/" target="_blank" rel="noopener noreferrer">Shutter Click 2</a> by Kaua Silbershlach Parodes, via Pixabay.
            </p>
          </div>
        </details>
      </section>

      {/* 06 Final outcome */}
      <section className="equia-sense-section click-section">
        <span className="project-section-label">
          <span className="equia-heading-number">06</span> FINAL OUTCOME
        </span>
        <h2>Memories on 35mm<span className="click-accent">.</span></h2>
        <p>
          The finished two-minute advertisement combines digital filmmaking
          with real analogue photographs. Their imperfections reinforce the
          idea of valuing the moment rather than pursuing the perfect image.
        </p>
        <figure className="click-film-gallery">
          <div className="click-film-grid">
            {photographs.map((photo) => (
              <img key={photo.file} src={imageBase + photo.file} alt={photo.alt} loading="lazy" />
            ))}
          </div>
          <figcaption>Original developed photographs captured using the Easypix 35mm film camera.</figcaption>
        </figure>
      </section>

      {/* 07 Reflection */}
      <section className="equia-sense-section click-section click-reflection">
        <span className="project-section-label">
          <span className="equia-heading-number">07</span> REFLECTION
        </span>
        <h2>Developing my creative confidence<span className="click-accent">.</span></h2>
        <p>
          Taking on the role of director gave me a greater appreciation for
          visual storytelling, collaboration and analogue photography. I
          particularly enjoyed working behind the camera and seeing our
          individual contributions come together in a finished film.
        </p>
        <div className="click-two-column">
          <div>
            <h3>Skills developed</h3>
            <p>
              I became more confident in communicating creative ideas,
              giving clear direction, encouraging natural performances
              and trusting the team when I was appearing in scenes.
            </p>
          </div>
          <div>
            <h3>Future development</h3>
            <p>
              I would plan alternative shots, allow greater flexibility
              for weather and location changes, and document more of
              the behind-the-scenes process.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
