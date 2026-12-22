import { scrollToSection } from '../utils/scroll'

// The site uses HashRouter, which already uses the URL "#" for routing,
// so normal href="#events" links would break it. This link scrolls to
// the section with the matching id instead.

export function ScrollLink({ to, className, children, onClick }) {
  return (
    <a
      href={`#/${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        scrollToSection(to)
        onClick?.()
      }}
    >
      {children}
    </a>
  )
}
