import { site } from '../data/site'
import { ScrollLink } from '../components/ScrollLink'

export function Hero() {
  return (
    <section id="top" className="hero">
      {/* full-width artwork: the butterfly wing runs off the left edge on purpose */}
      <h1 className="hero-banner">
        <img src={`${import.meta.env.BASE_URL}${site.heroImage}`} alt={site.name} />
      </h1>
      <div className="container hero-content">
        <div className="hero-buttons">
          <a className="btn btn-solid" href={site.donateUrl} target="_blank" rel="noreferrer">
            Donate Now
          </a>
          <ScrollLink to="events" className="btn btn-outline">
            Upcoming Events
          </ScrollLink>
        </div>
      </div>
    </section>
  )
}
