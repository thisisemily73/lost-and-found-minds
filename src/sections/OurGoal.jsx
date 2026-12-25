import { goals } from '../data/site'
import { goalIcons } from '../components/iconMaps'

export function OurGoal() {
  return (
    <section id="goal" className="section goal">
      <div className="container">
        <h2 className="section-title">
          Our <em>Goal</em>
        </h2>
        <div className="goal-pillars">
          {goals.map((goal, i) => {
            const Icon = goalIcons[goal.icon]
            return (
              <div key={goal.title} className="goal-pillar">
                <div className="goal-top">
                  <span className="goal-icon">
                    <Icon width={26} height={26} />
                  </span>
                  <span className="goal-number">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{goal.title}</h3>
                <p>{goal.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
