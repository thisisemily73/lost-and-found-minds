import { useRef } from 'react'
import { events } from '../data/site'
import { Flowers } from '../components/Flowers'
import { useInView } from '../utils/hooks'

export function Events() {
  const groundRef = useRef(null)
  const grown = useInView(groundRef, 0.3)

  return (
    <section id="events" className="section events">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        {events.length === 0 ? (
          <p className="center">No upcoming events right now. Check back soon!</p>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <article key={`${event.date}-${event.title}`} className="event-card">
                {event.flyer && (
                  <a
                    className="event-flyer"
                    href={`/flyers/${event.flyer}`}
                    target="_blank"
                    rel="noreferrer"
                    title="Open full-size flyer"
                  >
                    <img src={`/flyers/${event.flyer}`} alt={`Flyer for ${event.title}`} loading="lazy" />
                  </a>
                )}
                <span className="date-pill">{event.date}</span>
                <h3>{event.title}</h3>
                <p className="event-meta">
                  📍 {event.location}
                  <br />
                  🕒 {event.time}
                </p>
                <a className="event-link" href={event.link} target="_blank" rel="noreferrer">
                  RSVP / Learn more →
                </a>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* flowers growing on a hill that leads into Support Us */}
      <div className="ground" ref={groundRef}>
        <Flowers grown={grown} />
      </div>
    </section>
  )
}
