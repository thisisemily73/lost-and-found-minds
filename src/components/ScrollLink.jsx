import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../utils/scroll'

// The site uses HashRouter, which already uses the URL "#" for routing,
// so normal href="#events" links would break it. This link scrolls to
// the section with the matching id instead. On another page (like
// Research) it goes back to the home page first, which then scrolls there.

export function ScrollLink({ to, className, children, onClick }) {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <a
      href={`#/${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        if (document.getElementById(to)) {
          scrollToSection(to)
        } else {
          navigate(to === 'top' ? '/' : `/${to}`)
        }
        onClick?.()
      }}
      aria-current={location.pathname === `/${to}` ? 'location' : undefined}
    >
      {children}
    </a>
  )
}
