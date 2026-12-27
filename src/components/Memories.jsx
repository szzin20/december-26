const imageBaseUrl = `${import.meta.env.BASE_URL}images/`

const memories = [
  {
    src: `${imageBaseUrl}pic1.jpeg`,
    alt: 'A person in a pink hijab looking out over city traffic at dusk',
    caption: 'Senja di kota',
    shape: 'tall',
  },
  {
    src: `${imageBaseUrl}pict2.jpeg`,
    alt: 'Two people taking a reflection photo at a station',
    caption: 'MRT date',
    shape: 'wide',
  },
  {
    src: `${imageBaseUrl}pict3.jpeg`,
    alt: 'A person posing outdoors on a sunny day',
    caption: 'Ijo dengan sunrise',
    shape: 'square',
  },
  {
    src: `${imageBaseUrl}pict4.jpeg`,
    alt: 'Two people taking a photo together in a leafy garden',
    caption: 'Mirror selfie rapi',
    shape: 'square',
  },
]

export default function Memories() {
  return (
    <section className="section memories" id="memories">
      <div className="section__heading">
        <p className="eyebrow">Beberapa moment favorit belakangan ini</p>
        <h2>Bawah ini seng</h2>
        <p className="section__intro">
          Ya pokoknya ini sangat berkesan dehh moment nya!
        </p>
      </div>
      <div className="memory-grid">
        {memories.map((memory) => (
          <figure className={`memory memory--${memory.shape}`} key={memory.caption}>
            <img src={memory.src} alt={memory.alt} loading="lazy" />
            <figcaption>{memory.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
