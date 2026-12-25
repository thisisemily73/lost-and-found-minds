import { useState } from 'react'
import { site, donate } from '../data/site'
import { MailIcon } from '../components/Icons'
import { socialIcons } from '../components/iconMaps'

// Support Us (donate + socials) beside the Contact form, on deep plum.
export function SupportUs() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // There's no server yet, so the form opens the visitor's email app with
  // the message pre-filled. To collect messages without that step, you can
  // later hook this up to a form service like Formspree.
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="support" className="section support">
      <div className="container support-grid">
        <div className="support-donate">
          <h2>
            Support <em>Us</em>
          </h2>
          <p>{donate.text}</p>
          <a className="btn btn-light btn-large" href={site.donateUrl} target="_blank" rel="noreferrer">
            {donate.buttonLabel}
          </a>

          <ul className="social-list">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.platform]
              return (
                <li key={s.platform}>
                  <a className="social-button" href={s.url} target="_blank" rel="noreferrer">
                    {Icon && <Icon width={24} height={24} />}
                    <span>
                      <strong>{s.platform}</strong>
                      <br />
                      {s.handle}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="support-contact">
          <h2>Contact</h2>
          <p>
            Questions, ideas, or want to join? Email us at{' '}
            <a className="contact-email" href={`mailto:${site.email}`}>
              <MailIcon width={16} height={16} /> {site.email}
            </a>
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={update} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={update} required />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} value={form.message} onChange={update} required />
            </label>
            <button type="submit" className="btn btn-solid">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
