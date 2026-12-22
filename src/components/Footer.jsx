import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {site.name}. 💜 Made with love by our club members.
        </p>
      </div>
    </footer>
  )
}
