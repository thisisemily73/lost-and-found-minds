import { teamPictures } from '../data/site'

// Round profile picture for a team member, chosen in site.js (teamPictures):
//   'girl' or 'boy' -> a cartoon picture
//   'alya.jpg'      -> a real photo from /public/team
//   ''              -> their first initial
const BACKGROUNDS = ['#EFE6FA', '#E6DDF7', '#F3E8F7', '#E9E4F8']

export function Avatar({ name, size = 64 }) {
  const picture = teamPictures[name] ?? ''
  // each person gets the same soft background every time
  const bg = BACKGROUNDS[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % BACKGROUNDS.length]
  const style = { width: size, height: size, backgroundColor: bg }

  if (picture && picture !== 'girl' && picture !== 'boy') {
    return (
      <span className="avatar" style={style}>
        <img src={`${import.meta.env.BASE_URL}team/${picture}`} alt="" loading="lazy" />
      </span>
    )
  }

  if (picture === 'girl' || picture === 'boy') {
    return (
      <span className="avatar" style={style}>
        <Cartoon look={picture} />
      </span>
    )
  }

  return (
    <span className="avatar avatar-initial" style={{ ...style, fontSize: size * 0.42 }} aria-hidden="true">
      {name.charAt(0)}
    </span>
  )
}

// a simple, cute head-and-shoulders drawing in the site's purples
function Cartoon({ look }) {
  const plum = 'var(--deep-plum)'
  const hair = '#5B3A86'
  const face = '#FBF4EE'
  const shirt = look === 'girl' ? '#B9A3E3' : '#9C86D8'

  return (
    <svg viewBox="14 18 72 72" width="100%" height="100%" aria-hidden="true">
      {/* long hair behind the head */}
      {look === 'girl' && <path d="M 24 50 C 20 24, 80 24, 76 50 L 80 84 L 20 84 Z" fill={hair} />}
      {/* shoulders */}
      <path d="M 18 100 C 20 78, 80 78, 82 100 Z" fill={shirt} stroke={plum} strokeWidth="2" />
      {/* neck + face */}
      <rect x="44" y="64" width="12" height="12" rx="4" fill={face} stroke={plum} strokeWidth="2" />
      <circle cx="50" cy="48" r="20" fill={face} stroke={plum} strokeWidth="2" />
      {/* hair on top */}
      {look === 'girl' ? (
        <path d="M 30 46 C 30 26, 70 26, 70 46 C 62 40, 52 34, 44 36 C 40 40, 35 44, 30 46 Z" fill={hair} />
      ) : (
        <path d="M 30 44 C 28 26, 72 24, 70 44 C 66 38, 58 34, 50 35 C 42 34, 34 38, 30 44 Z" fill={hair} />
      )}
      {/* a little bow for the girl */}
      {look === 'girl' && (
        <g transform="translate(66 31)">
          <path d="M 0 0 L -8 -5 L -8 5 Z M 0 0 L 8 -5 L 8 5 Z" fill="#E7A6C9" stroke={plum} strokeWidth="1.5" strokeLinejoin="round" />
          <circle r="2.2" fill="#E7A6C9" stroke={plum} strokeWidth="1.5" />
        </g>
      )}
      {/* closed happy eyes, smile and blush */}
      <path d="M 41 49 Q 43.5 46.5 46 49 M 54 49 Q 56.5 46.5 59 49" fill="none" stroke={plum} strokeWidth="2" strokeLinecap="round" />
      <path d="M 45 56 Q 50 60 55 56" fill="none" stroke={plum} strokeWidth="2" strokeLinecap="round" />
      <circle cx="39" cy="55" r="3" fill="#F2B8CF" opacity="0.8" />
      <circle cx="61" cy="55" r="3" fill="#F2B8CF" opacity="0.8" />
    </svg>
  )
}
