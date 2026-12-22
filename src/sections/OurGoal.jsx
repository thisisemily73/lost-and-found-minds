import { goals } from '../data/site'
import { goalIcons } from '../components/iconMaps'

export function OurGoal() {
  return (
    <section id="goal" className="section goal">
      <div className="container">
        <h2>Our Goal</h2>
        <div className="goal-pillars">
          {goals.map((goal, i) => {
            const Icon = goalIcons[goal.icon]
            return (
              <div key={goal.title} className="goal-pillar">
                <Icon width={44} height={44} />
                <h3>
                  {i + 1}. {goal.title}
                </h3>
                <p>{goal.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
