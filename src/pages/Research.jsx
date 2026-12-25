import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { Avatar } from '../components/Avatar'
import { ForgetMeNot } from '../components/Flowers'
import { research, team } from '../data/site'

// Its own page: site.com/#/research
// The updates come from `research` in site.js.
export function Research() {
  // start at the top of the page when you arrive
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const researchTeam = team.groups.find((g) => g.name === 'Research Team')
  const people = researchTeam ? [researchTeam.leader, ...researchTeam.members].filter(Boolean) : []

  return (
    <>
      <Navbar />
      <main>
        <section className="research-hero">
          <div className="container">
            <Link to="/" className="back-link">
              ← Back to home
            </Link>
            <h1 className="research-title">
              Monthly Alzheimer&apos;s <em>Research</em>
            </h1>
            <p className="research-intro">{research.intro}</p>
          </div>
        </section>

        <section className="section research-updates">
          <div className="container">
            {research.updates.length === 0 ? (
              <div className="research-empty">
                <ForgetMeNot size={110} />
                <h2>Our first monthly update is coming soon.</h2>
                <p>Check back at the start of next month.</p>
              </div>
            ) : (
              <div className="research-list">
                {research.updates.map((u) => (
                  <article key={`${u.month}-${u.title}`} className="research-card">
                    <p className="research-month">{u.month}</p>
                    <h2>{u.title}</h2>
                    <p className="research-summary">{u.summary}</p>
                    <div className="research-footer">
                      {u.author && (
                        <span className="research-author">
                          <Avatar name={u.author} size={32} />
                          {u.author}
                        </span>
                      )}
                      {u.source?.url && (
                        <a href={u.source.url} target="_blank" rel="noreferrer" className="research-source">
                          Read the source{u.source.title ? `: ${u.source.title}` : ''} →
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {people.length > 0 && (
          <section className="section research-team">
            <div className="container">
              <h2 className="section-title">
                Our Research <em>Team</em>
              </h2>
              <ul className="team-members research-team-list">
                {people.map((name) => (
                  <li key={name} className="team-member">
                    <Avatar name={name} size={44} />
                    <span>
                      {name}
                      {name === researchTeam.leader && <small> · Leader</small>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
