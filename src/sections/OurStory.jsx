import { story } from '../data/site'
import { Found } from '../components/Found'

// Our Story, laid out like a memory: a big opening quote, the story,
// the song, a full-width "Why are we here?" moment, then the founding.
export function OurStory() {
  const { opening, paragraphs, song, question, founder, closing, final } = story

  return (
    <section id="story" className="section story-section">
      <div className="container story">
        <h2 className="section-title">
          Our <em>Story</em>
        </h2>

        <blockquote className="story-opening">
          <Found as="p" className="story-opening-quote">
            “{opening.quote}”
          </Found>
          <p className="story-opening-text">{opening.text}</p>
        </blockquote>

        <div className="story-body">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <figure className="story-song">
            <figcaption>{song.intro}</figcaption>
            <Found as="blockquote" className="story-song-lyric">
              “{song.lyric}”
            </Found>
          </figure>

          <p>{question.intro}</p>
        </div>
      </div>

      {/* the turning point, full width */}
      <div className="story-question">
        <div className="container">
          <Found as="h3" className="story-question-heading">
            {question.heading}
          </Found>
          <div className="story-answers">
            {question.answers.map((answer, i) => (
              <Found key={answer} as="p" delay={300 + i * 350} className="story-answer">
                {answer}
              </Found>
            ))}
          </div>
        </div>
      </div>

      <div className="container story">
        <Found as="p" className="story-founder">
          {founder}
        </Found>

        <div className="story-body">
          {closing.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="story-final">
          {final.map((line, i) => (
            <Found key={line} as="p" delay={i * 300}>
              {line}
            </Found>
          ))}
        </div>
      </div>
    </section>
  )
}
