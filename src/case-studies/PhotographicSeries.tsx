type Detail = [string, string];

type Photo = {
  id: string;
  number: string;
  category: string;
  title: string;
  image?: string;
  alt?: string;
  description: string;
  settings: Detail[];
  editing: string;
  adjustments: Detail[];
};

const photos: Photo[] = [
  {
    id: "my-passions",
    number: "01",
    category: "Creative flat-lay",
    title: "Pieces of me",
    image: "photography-cover.jpg",
    alt: "Creative flat-lay exploring my personal interests",
    description:
      "Rather than choosing a single passion, I brought together objects from horse riding, painting, drawing, sewing, baking and beauty. I experimented with arrangements, using a white background, overlapping objects and pockets of colour to create a balanced composition that felt personal to me.",
    settings: [
      ["Camera", "iPhone 17 Pro Max"],
      ["Camera app", "Lumina"],
      ["Focal length", "48 mm equivalent"],
      ["Aperture", "f/1.8"],
      ["ISO", "100"],
      ["Shutter speed", "1/100 sec"],
      ["Lighting", "Natural daylight, no flash"],
      ["Equipment", "Tripod"],
    ],
    editing:
      "I brightened the white background while retaining the natural colours and small details of the objects. Reduced highlights kept the lighter areas from becoming harsh.",
    adjustments: [
      ["Exposure", "+5"],
      ["Brilliance", "+15"],
      ["Shadows", "+10"],
      ["Contrast", "+5"],
      ["Vibrance", "+10"],
      ["Definition", "+10"],
      ["Highlights", "−10"],
    ],
  },
  {
    id: "portrait",
    number: "02",
    category: "Professional portrait",
    title: "In natural light",
    image: "photography-portrait.jpeg",
    alt: "Outdoor professional portrait framed by autumn foliage at the University of Limerick",
    description:
      "I wanted a professional portrait that felt confident, creative and approachable. Natural light and autumn colours at the University of Limerick created a warm backdrop, while a simple black top kept attention on my face. I used the phone's 3 × 3 grid and experimented with cropping to find a balanced composition.",
    settings: [
      ["Camera", "iPhone 17 Pro Max"],
      ["Focal length", "48 mm equivalent"],
      ["Aperture", "f/1.78"],
      ["ISO", "100"],
      ["Shutter speed", "1/657 sec"],
    ],
    editing:
      "I balanced the highlights and shadows and reduced the artificial-looking background blur around my hair, keeping the portrait polished but natural.",
    adjustments: [
      ["Highlights", "−15"],
      ["Shadows", "+10"],
      ["Portrait depth", "f/4.5 to f/5.6"],
    ],
  },
  {
    id: "after-dark",
    number: "03",
    category: "Night photography",
    title: "After dark",
    image: "photography-sculpture.jpeg",
    alt: "The Needle sculpture and golden streetlights reflected in water at night",
    description:
      "The Needle sculpture at the University of Limerick offered an opportunity to experiment with reflections and low-light photography. I centred the sculpture and stepped back to include the trees, streetlights and water. The contrast between the golden light and the dark sky creates a calm, balanced composition.",
    settings: [
      ["Camera", "iPhone 17 Pro Max"],
      ["Focal length", "48 mm equivalent"],
      ["Aperture", "f/1.78"],
      ["ISO", "1600"],
      ["Shutter speed", "1/17 sec"],
      ["Lighting", "Existing streetlights, no flash"],
    ],
    editing:
      "I softened the bright streetlights, toned down the strong yellow cast and reduced grain in darker areas. Cropping out the brick paving allowed the water to become the foreground.",
    adjustments: [
      ["Highlights", "−30"],
      ["Warmth", "−15"],
      ["Noise reduction", "20"],
      ["Cropping", "Removed brick paving from the bottom"],
    ],
  },
];

function DataList({ items }: { items: Detail[] }) {
  return (
    <dl className="photo-data-list">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function PhotoDetails({ photo }: { photo: Photo }) {
  return (
    <details className="photo-details">
      <summary>
        <span>Camera settings & editing</span>
        <span className="photo-toggle" aria-hidden="true" />
      </summary>
      <div className="photo-details-content">
        <h3>Camera settings</h3>
        <DataList items={photo.settings} />
        <h3>Editing approach</h3>
        <p>{photo.editing}</p>
        <DataList items={photo.adjustments} />
      </div>
    </details>
  );
}

function PhotoStory({ photo, reverse = false }: { photo: Photo; reverse?: boolean }) {
  return (
    <section
      id={photo.id}
      className={`photo-story${reverse ? " photo-story-reverse" : ""}`}
      aria-labelledby={`${photo.id}-title`}
    >
      <div className="photo-story-copy">
        <div className="photo-kicker">
          <span className="photo-index">{photo.number}</span>
          <span>{photo.category}</span>
        </div>
        <h2 id={`${photo.id}-title`}>{photo.title}<span className="photo-dot">.</span></h2>
        <p>{photo.description}</p>
        <PhotoDetails photo={photo} />
      </div>
      {photo.image && (
        <figure className="photo-story-image">
          <img
            src={`${import.meta.env.BASE_URL}images/photography-series/${photo.image}`}
            alt={photo.alt ?? ""}
            loading="lazy"
            decoding="async"
          />
        </figure>
      )}
    </section>
  );
}

export default function PhotographicSeries() {
  const [flatlay, portrait, night] = photos;

  return (
    <div className="photography-project">
      <section id="overview" className="photo-intro" aria-labelledby="photo-intro-title">
        <div className="photo-intro-copy">
          <span className="project-section-label">The collection</span>
          <h2 id="photo-intro-title">Three perspectives<span className="photo-dot">.</span></h2>
        </div>
        <div className="photo-focus">
          <h3>Creative focus</h3>
          <ul>
            <li>Composition & framing</li>
            <li>Natural & artificial light</li>
            <li>Exposure & camera control</li>
            <li>Editing & colour adjustment</li>
          </ul>
        </div>
      </section>

      {/* The flat-lay photograph is already the shared project hero. */}
      <PhotoStory photo={flatlay} />

      <PhotoStory photo={portrait} reverse />

      <PhotoStory photo={night} />
    </div>
  );
}
