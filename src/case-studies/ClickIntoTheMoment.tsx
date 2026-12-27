
export default function ClickIntoTheMoment() {

return (
 
 <section className="video-project">
{/* Quick project summary for portfolio visitors */}
<div className="project-quick-info">

  <div className="project-info-item">
    <span>My Role</span>
    <p>Director & Scriptwriter</p>
  </div>

  <div className="project-info-item">
    <span>Project Type</span>
    <p>Collaborative University Project</p>
  </div>

  <div className="project-info-item">
    <span>Tools</span>
    <p>Easypix 35mm, iPhone & CapCut</p>
  </div>

  <div className="project-info-item">
    <span>Deliverable</span>
    <p>2-minute Promotional Film</p>
  </div>

</div>
{/* Quick project overview for portfolio visitors */}
<div className="project-overview-grid">

  <div className="project-overview-item">
    <span className="project-section-label">
      01 — The Brief
    </span>

    <h2>The challenge</h2>

    <p>
      Create a promotional video for a product
      of our choice, using visual storytelling
      to communicate its appeal to a target audience.
    </p>

    <p>
      Our group selected the Easypix 35mm film
      camera, exploring friendship, nostalgia
      and the value of capturing everyday moments.
    </p>
  </div>

  <div className="project-overview-item">
    <span className="project-section-label">
      02 — My Contribution
    </span>

    <h2>What I did</h2>

    <ul className="project-contribution-list">
      <li>Creative direction</li>
      <li>Scriptwriting & scene planning</li>
      <li>Directing & filming</li>
      <li>Analogue photography</li>
      <li>Production coordination & reporting</li>
    </ul>
  </div>

</div>

{/* Featured project outcome */}
<section className="project-featured-outcome">

  <span className="project-section-label">
    03 — The Outcome
  </span>

  <h2>Memories on 35mm</h2>

  <p>
    A two-minute promotional film combining digital
    filmmaking with authentic analogue photography,
    celebrating friendship and everyday memories.
  </p>

  {/* Gallery of original developed film photographs */}
  <div className="video-film-grid">

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-03.jpg`}
      alt="Developed 35mm film photograph 3"
    />

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-01.jpg`}
      alt="Developed 35mm film photograph 1"
    />

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-02.jpg`}
      alt="Developed 35mm film photograph 2"
    />

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-04.jpg`}
      alt="Developed 35mm film photograph 4"
    />

  </div>

  <p className="project-outcome-caption">
    Original photographs captured using the Easypix
    35mm film camera.
  </p>

</section>

{/* Introduces the project development and documentation */}
<div className="project-documentation-intro">
  <span className="project-section-label">
    04 — Behind the Project
  </span>

  <h2>The creative process</h2>

  <p>
    Explore the development, production and personal
    reflection behind Click Into the Moment.
  </p>
</div>

{/* Expandable group production blog */}
<details className="project-blog">
  <summary className="project-blog-heading">
    <div>
      <h3>Blog 1 — Group Video Production</h3>
      <p>Concept, planning, filming and editing</p>
    </div>
    <i className="bi bi-chevron-down project-blog-chevron"></i>
  </summary>

  <div className="project-blog-content">

    {/* Introduces the background and purpose of my video project */}
    <h3>Project Overview</h3>

    {/* Explains the concept and purpose of my video production project */}
<p>
  Click Into the Moment is a nostalgic promotional film created
  for the Easypix 35mm film camera. The project explores friendship,
  shared experiences and the importance of capturing everyday
  moments through analogue photography.
</p>

{/* Explains how the video concept was developed */}
<h3>Concept Development</h3>

<p>
  Our group explored several ideas for promoting the Easypix 35mm
  camera, including a grandmother sharing old photographs and
  friends capturing a day together. We developed these ideas
  into a story about an international student looking back
  on her time in Limerick, using film photographs to connect
  friendship, memories and nostalgia.
</p>

{/* Displays my initial concept brainstorming */}
<img
  src={`${import.meta.env.BASE_URL}images/click-into-the-moment/concept-development.jpg`}
  alt="Initial brainstorming exploring the Easypix camera concept and target audience"
  className="video-process-image"
/>

{/* Explains the planning process before filming */}
<h3>Pre-production & Storyboarding</h3>

<p>
  During pre-production, our group developed the storyline,
  planned the individual scenes and created a storyboard
  to guide filming. I took responsibility for writing and
  organising the final script, making sure the actions,
  camera shots and transitions were clearly described.
</p>

<p>
  The storyboard helped us visualise how the scenes would
  connect and how the Easypix camera would be incorporated
  into the story. It also provided a reference during filming,
  although some shots needed to be adapted to suit the
  locations and conditions.
</p>

{/* Displays the group storyboard used during planning */}
<img
  src={`${import.meta.env.BASE_URL}images/click-into-the-moment/storyboard.jpg`}
  alt="Hand-drawn storyboard showing the planned camera shots and scenes around Limerick"
  className="video-process-image video-storyboard-image"
/>

{/* Credits the group member who illustrated the storyboard */}
<p className="video-image-caption">
  Storyboard illustrating the planned shot sequence for
  Click Into the Moment. Illustrated by a group member
  as part of our collaborative pre-production process.
</p>

{/* Explains the filming process and locations */}
<h3>Filming & Production</h3>

<p>
  Filming took place across two stages. The bedroom scenes
  were filmed separately by Abby and Martina, while I was
  involved in filming around Limerick city centre. Our
  locations included the Treaty Stone, St Mary's Cathedral
  and the Milk Market, providing recognisable backdrops
  for the story.
</p>

<p>
  During filming, I helped direct the group, organise shots
  and coordinate movements to capture natural interactions
  between the characters. We followed our storyboard while
  adapting camera positions and scenes when necessary.
  I also appeared in the advertisement and helped capture
  photographs using my Easypix 35mm camera.
</p>


{/* Explains the group's cinematography decisions */}
<h3>Cinematography & Shot Selection</h3>

<p>
  We used a combination of wide shots, medium shots
  and close-ups to communicate the story visually.
  Wide shots established the locations around
  Limerick, while medium shots captured the friends
  walking, laughing and interacting naturally.
  Close-ups focused on the Easypix camera,
  demonstrating how it was held and used to
  capture photographs.
</p>

<p>
  We also used shots from the photographer's
  perspective, moving between someone taking a
  photograph and footage of the moment being
  captured. This helped viewers feel part of the
  experience. All footage was filmed in landscape
  orientation using an iPhone 17 and tripod,
  helping us maintain steady and consistent shots.
</p>

{/* Explains the editing techniques used in the video */}
<h3>Editing & Visual Effects</h3>

<p>
  Our group used CapCut to edit the advertisement,
  combining transitions, visual effects and shorter
  cuts to create a consistent narrative. At the
  beginning, the video zooms into the Easypix camera
  lens in Lea's bedroom before transitioning into
  her memories. The same transition is used to
  return to the bedroom at the end, connecting
  the flashback with the present.
</p>

<p>
  When a character takes a photograph, the footage
  briefly freezes and the actual developed 35mm
  photograph appears on screen. This allows viewers
  to see the results of using the camera. We also
  shortened longer scenes to maintain the pace
  of the advertisement and created a stop-motion
  sequence featuring the Easypix camera surrounded
  by printed photographs for the ending.
</p>

{/* Explains the soundtrack and sound design */}
<h3>Sound & Music</h3>

<p>
  For the background music, our group selected
  The Trip by Marat Mukhamadiev (MarkJuly),
  sourced from Pixabay. Its upbeat acoustic
  sound complemented the scenes of friends
  exploring Limerick and helped create a
  happy, nostalgic atmosphere.
</p>

<p>
  We chose not to include dialogue, allowing
  the music, actions and photographs to tell
  the story. Camera shutter-click sound effects
  were added whenever a photograph was taken
  and the developed 35mm image appeared.
  These sounds helped connect the photographs
  to the Easypix camera and made the
  interactions feel more realistic.
</p>

{/* References for music and sound effects */}
<p>References</p>

<p>
  Mukhamadiev, M. (n.d.) <em>The Trip</em> [Music].
  Pixabay. Available at:{" "}
  <a
    href="https://pixabay.com/music/upbeat-uplifting-acoustic-indie-folk-the-trip-112317/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Pixabay - The Trip
  </a>
</p>

<p>
  Kaua Silbershlach Parodes (n.d.) <em>Shutter Click 2</em>
  [Sound effect]. Pixabay. Available at:{" "}
  <a
    href="https://pixabay.com/sound-effects/technology-shutter-click-2-494026/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Pixabay - Shutter Click 2
  </a>
</p>

{/* Explains the challenges encountered during production */}
<h3>Challenges & Problem-Solving</h3>

<p>
  One of the main challenges was coordinating filming
  schedules while working around unpredictable weather.
  Most scenes were filmed outdoors, and the overcast
  conditions created uncertainty when using slightly
  expired 35mm film, as we could not check the photographs
  until they were developed.
</p>

<p>
  Filming in public spaces also required flexibility.
  We had to position equipment safely, avoid obstructing
  pedestrians and adapt some of our planned shots.
  Maintaining continuity was particularly important,
  especially when the camera was passed between characters
  and the perspective needed to change with them.
</p>

{/* Reflects on the final outcome and learning */}
<h3>Final Outcome</h3>

<p>
  The final advertisement brings together our original
  concept of friendship, nostalgia and analogue photography.
  The developed 35mm photographs became part of the finished
  video, reinforcing the idea of capturing meaningful moments
  rather than focusing on creating perfect images.
</p>

{/* Displays four developed 35mm film photographs */}
<div className="video-film-grid">
  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-03.jpg`}
    alt="Developed 35mm film photograph 3"
  />

  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-01.jpg`}
    alt="Developed 35mm film photograph 1"
  />

  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-02.jpg`}
    alt="Developed 35mm film photograph 2"
  />

  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-04.jpg`}
    alt="Developed 35mm film photograph 4"
  />
</div>
  </div>
</details>

{/* Expandable individual production reflection */}
<details className="project-blog">
  <summary className="project-blog-heading">
    <div>
      <h3>Blog 2 — Individual Production Reflection</h3>
      <p>My responsibilities, experience and learning</p>
    </div>
    <i className="bi bi-chevron-down project-blog-chevron"></i>
  </summary>

  <div className="project-blog-content">


{/* Explains my individual contribution to the group project */}
<h3>My Role & Responsibilities</h3>

<p>
  As director, I helped shape the creative direction of the
  advertisement, guiding how the story would be communicated
  through each scene. I contributed to the group brainstorming
  and script development before organising and writing the
  final script to support our storyboard and filming.
</p>

<p>
  During production, I directed scenes, helped with filming
  and appeared in the advertisement. I also supplied the
  Easypix 35mm camera, organised the development of our
  film photographs and led the preparation of our group
  production report.
</p>

{/* Displays a behind-the-scenes photograph from filming */}
<img
  src={`${import.meta.env.BASE_URL}images/click-into-the-moment/behind-the-scenes.jpg`}
  alt="Behind-the-scenes photograph taken during filming in Limerick city centre"
  className="video-process-image video-behind-scenes-image"
/>

{/* Describes the photograph */}
<p className="video-image-caption">
  Behind the scenes during the filming of
  Click Into the Moment in Limerick city centre.
</p>

<p>
  One of the things I enjoyed most about this project was
  developing my interest in film photography. I originally
  bought the Easypix camera because I liked the idea of
  capturing a moment without immediately checking or
  retaking the photograph. Seeing our developed photographs
  reinforced this for me. Not every image turned out
  perfectly, particularly because of the weather and older
  film, but I felt that these imperfections added to their
  character. This connected closely with the message of
  our advertisement: enjoying the moment rather than
  trying to capture the perfect photograph.
</p>

{/* Reflects on the skills developed through directing */}
<p>
  Taking on the role of director was a valuable learning
  experience. Initially, I found it challenging to explain
  how I wanted scenes to look while making sure everyone
  felt comfortable in front of the camera. As filming
  progressed, I became more confident in giving clear,
  simple directions and encouraging natural interactions.
  I also learned the importance of trusting my group,
  particularly when I was appearing in scenes and could
  not see exactly what was being filmed. This experience
  helped me develop my communication, teamwork and
  creative decision-making skills.
</p>

{/* Reflects on challenges and future improvements */}
<p>
  One of the biggest things I learned was the importance
  of continuity when telling a story through video.
  Because our advertisement involved passing the film
  camera between friends, we had to pay attention to
  whose perspective each shot represented. I also
  underestimated how much planning was needed to turn
  our storyboard into actual footage, particularly when
  working around the weather and public locations.
  In future projects, I would plan alternative shots,
  allow more flexibility in the filming schedule and
  document more of the behind-the-scenes process.
</p>

{/* Concludes the personal reflection */}
<p>
  Overall, this project gave me a greater appreciation
  for the creative process behind video production.
  Before this assignment, filmmaking was not something
  I had a particularly strong interest in, but I really
  enjoyed developing our ideas into a finished
  advertisement. I especially enjoyed working behind
  the camera and seeing how our different contributions
  came together. The experience has encouraged me to
  explore photography and filmmaking further, while
  giving me more confidence in directing and
  communicating creative ideas.
</p>
  </div>
</details>
  </section>
);
}
