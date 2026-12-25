import { site } from '../data/site'
import { socialIcons } from './iconMaps'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {site.name}. 💜 Made with love by our club members.
        </p>
        <ul className="footer-socials">
          {site.socials.map((s) => {
            const Icon = socialIcons[s.platform]
            return (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={`${site.name} on ${s.platform}`}>
                  {Icon && <Icon width={20} height={20} />}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
