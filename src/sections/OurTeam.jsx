import { team } from '../data/site'
import { Avatar } from '../components/Avatar'

export function OurTeam() {
  return (
    <section id="team" className="section team">
      <div className="container">
        <h2 className="section-title">
          Our <em>Team</em>
        </h2>
        <p className="section-intro">
          The students behind Lost &amp; Found Minds: planning events, raising funds, creating art, and
          spreading the word.
        </p>

        {/* Executive Team */}
        <TeamSection
          title="Executive Team"
          people={team.executive.map((person) => ({ ...person, key: `${person.role}-${person.name}` }))}
        />

        {/* one section per team: the leader first, then the members */}
        {team.groups.map((group) => (
          <TeamSection
            key={group.name}
            title={group.name}
            people={[
              ...(group.leader ? [{ name: group.leader, role: 'Leader', isLeader: true, key: `leader-${group.leader}` }] : []),
              ...group.members.map((name) => ({ name, key: name })),
            ]}
          />
        ))}
      </div>
    </section>
  )
}

// a heading with a grid of person cards under it
function TeamSection({ title, people }) {
  return (
    <div className="team-section">
      <h3 className="team-heading">{title}</h3>
      <ul className="team-grid">
        {people.map((person) => (
          <li key={person.key} className={person.isLeader ? 'team-card is-leader' : 'team-card'}>
            <Avatar name={person.name} size={56} />
            <div>
              <p className="team-card-name">{person.name}</p>
              {person.role && <p className="team-card-role">{person.role}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
