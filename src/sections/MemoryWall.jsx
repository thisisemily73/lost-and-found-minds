import { useEffect, useRef, useState } from 'react'
import { memoryWall } from '../data/site'
import { getDb } from '../firebase'
import { useInView } from '../utils/hooks'

const MAX_TEXT = 200
const MAX_NAME = 40

// Visitors share a short memory of someone they love. New memories are saved
// with approved: false and only appear once someone sets approved to true in
// the Firebase console, so nothing goes up without being read first.
export function MemoryWall() {
  const sectionRef = useRef(null)
  const nearby = useInView(sectionRef, 0.05)

  const [memories, setMemories] = useState([])
  const [form, setForm] = useState({ text: '', name: '', website: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  // load approved memories once the section is close to being seen
  useEffect(() => {
    if (!nearby) return
    let cancelled = false
    getDb()
      .then(({ db, firestore: fs }) =>
        fs.getDocs(
          fs.query(fs.collection(db, 'memories'), fs.where('approved', '==', true), fs.limit(60)),
        ),
      )
      .then((snap) => {
        if (cancelled) return
        const list = snap.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0))
        setMemories(list)
      })
      .catch(() => {
        // database not set up yet, or offline: the form still shows on its own
      })
    return () => {
      cancelled = true
    }
  }, [nearby])

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const text = form.text.trim()
    const name = form.name.trim()
    if (text.length < 3) return

    // a hidden field only bots fill in: pretend it worked and save nothing
    if (form.website) {
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const { db, firestore: fs } = await getDb()
      await fs.addDoc(fs.collection(db, 'memories'), {
        text: text.slice(0, MAX_TEXT),
        name: name.slice(0, MAX_NAME),
        approved: false,
        createdAt: fs.serverTimestamp(),
      })
      setForm({ text: '', name: '', website: '' })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="memories" className="section memories" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          Memory <em>Wall</em>
        </h2>
        <p className="section-intro">{memoryWall.intro}</p>

        {/* the form sits beside the wall once there are approved memories, centered on its own until then */}
        <div className={`memories-layout ${memories.length > 0 ? 'has-memories' : ''}`}>
          <form className="memory-form" onSubmit={handleSubmit}>
            <label>
              <span className="memory-label">I remember…</span>
              <textarea
                name="text"
                rows={4}
                maxLength={MAX_TEXT}
                value={form.text}
                onChange={update}
                placeholder="…my grandmother humming while she cooked."
                required
              />
              <span className="memory-count">
                {form.text.length}/{MAX_TEXT}
              </span>
            </label>
            <label>
              <span className="memory-label">Your first name or initials (optional)</span>
              <input name="name" maxLength={MAX_NAME} value={form.name} onChange={update} />
            </label>
            {/* hidden from people; catches spam bots */}
            <input
              className="visually-hidden"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={update}
              aria-hidden="true"
            />
            <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sharing…' : 'Share a memory'}
            </button>
            <p className="memory-status" role="status">
              {status === 'sent' && 'Thank you. Your memory will appear once our team has read it.'}
              {status === 'error' &&
                "Sorry, we couldn't save that right now. Please try again a little later."}
            </p>
          </form>

          {memories.length > 0 && (
            <ul className="memory-wall">
              {memories.map((m, i) => (
                <li
                  key={m.id}
                  className="memory-card"
                  style={{ '--tilt': `${[-1.5, 1, -0.5, 1.5, -1][i % 5]}deg`, '--float-delay': `${(i % 4) * -1.5}s` }}
                >
                  <p className="memory-text">“{m.text}”</p>
                  {m.name && <p className="memory-name">— {m.name}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
