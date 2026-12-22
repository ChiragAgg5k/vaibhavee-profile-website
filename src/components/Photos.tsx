type Photo = {
  name: string
  caption: string
  width: number
  height: number
}

const PHOTOS: Array<Photo> = [
  {
    name: 'scopely',
    caption: 'GenAI team at Scopely',
    width: 1000,
    height: 750,
  },
  {
    name: 'git-together',
    caption: 'Git Together at Microsoft, Greater Noida, 2024',
    width: 800,
    height: 800,
  },
  {
    name: 'devfest',
    caption: 'Google DevFest New Delhi, 2023',
    width: 1000,
    height: 750,
  },
  {
    name: 'showcase',
    caption: 'Second-year project showcase, Bennett University',
    width: 1000,
    height: 750,
  },
  {
    name: 'luminous',
    caption: 'Luminous Techno-X finals',
    width: 700,
    height: 933,
  },
  {
    name: 'research-hackathon',
    caption: 'Research hackathon, Bennett University',
    width: 1152,
    height: 520,
  },
]

export function Photos() {
  return (
    <section className="section" id="photos">
      <h2>Teams and events</h2>
      <div className="photos">
        {PHOTOS.map((photo) => (
          <figure
            key={photo.name}
            style={{ flexGrow: photo.width / photo.height }}
          >
            <img
              src={`/assets/photos/${photo.name}.webp`}
              alt={photo.caption}
              width={photo.width}
              height={photo.height}
              loading="lazy"
            />
            <figcaption className="meta">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
