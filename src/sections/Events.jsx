import { useRef } from 'react'
import { events } from '../data/site'
import { Flowers, ForgetMeNot } from '../components/Flowers'
import { useInView } from '../utils/hooks'

// slight tilts so the polaroids look pinned up by hand
const TILTS = [-2, 1.5, -1, 2, -1.5, 1]

export function Events() {
  const groundRef = useRef(null)
  const grown = useInView(groundRef, 0.3)

  return (
    <section id="events" className="section events">
      <div className="container">
        <h2 className="section-title">
          Upcoming <em>Events</em>
        </h2>
        {events.length === 0 ? (
          <p className="center">No upcoming events right now. Check back soon!</p>
        ) : (
          <div className="events-grid">
            {events.map((event, i) => (
              <article
                key={`${event.date}-${event.title}`}
                className="polaroid"
                style={{ '--tilt': `${TILTS[i % TILTS.length]}deg` }}
              >
                {event.flyer ? (
                  <a
                    className="polaroid-photo"
                    href={`/flyers/${event.flyer}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Open full-size flyer"
                  >
                    <img src={`/flyers/${event.flyer}`} alt={`Flyer for ${event.title}`} loading="lazy" />
                  </a>
                ) : (
                  <div className="polaroid-photo polaroid-empty">
                    <ForgetMeNot size={96} />
                    <span>Flyer coming soon</span>
                  </div>
                )}
                <div className="polaroid-caption">
                  <p className="polaroid-date">{event.date}</p>
                  <h3>{event.title}</h3>
                  <p className="polaroid-meta">
                    {event.location}
                    <br />
                    {event.time}
                  </p>
                  {event.link && event.link !== '#' && (
                    <a className="polaroid-link" href={event.link} target="_blank" rel="noreferrer">
                      RSVP / Learn more →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* forget-me-nots growing on a hill that leads into Support Us */}
      <div className="ground" ref={groundRef}>
        <Flowers grown={grown} />
      </div>
    </section>
  )
}
