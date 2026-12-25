import { site, impact, events } from '../data/site'
import { ScrollLink } from '../components/ScrollLink'
import { Found } from '../components/Found'

export function Hero() {
  // the numbers row: the ones from site.js, plus a live count of events
  const stats = [...impact, { value: String(events.length), label: 'upcoming events' }]

  return (
    <section id="top" className="hero">
      <div className="container hero-content">
        {/* one heading, three lines that come into focus one after another */}
        <h1 className="hero-text">
          <Found delay={0}>Honoring Memories.</Found>
          <Found delay={350}>Funding Solutions.</Found>
          <Found delay={700} className="strong-statement">
            Supporting Minds.
          </Found>
        </h1>
        <p className="site-desc">
          We are a student-led community dedicated to breaking the stigma around Alzheimer's
          disease, supporting caregivers, and celebrating the stories that make us who we are.
        </p>
        <div className="hero-buttons">
          <a className="btn btn-solid" href={site.donateUrl} target="_blank" rel="noreferrer">
            Donate Now
          </a>
          <ScrollLink to="events" className="btn btn-outline">
            Upcoming Events
          </ScrollLink>
        </div>

        <dl className="impact">
          {stats.map((stat) => (
            <div key={stat.label} className="impact-item">
              <dt className="impact-value">{stat.value}</dt>
              <dd className="impact-label">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
