import { story } from '../data/site'

export function OurStory() {
  return (
    <section id="story" className="section">
      <div className="container story">
        <h2>{story.heading}</h2>
        {story.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  )
}
