import { useState } from 'react'
import { site, navLinks } from '../data/site'
import { ScrollLink } from './ScrollLink'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <ScrollLink to="top" className="navbar-brand" onClick={close}>
          <img className="navbar-logo" src={`${import.meta.env.BASE_URL}${site.logo}`} alt="" />
          <span>{site.name}</span>
        </ScrollLink>

        <button
          className="navbar-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <nav className={`navbar-links ${open ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <ScrollLink key={link.id} to={link.id} onClick={close}>
              {link.label}
            </ScrollLink>
          ))}
          <a className="btn btn-solid navbar-donate" href={site.donateUrl} target="_blank" rel="noreferrer">
            Donate
          </a>
        </nav>
      </div>
    </header>
  )
}
