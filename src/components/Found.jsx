import { useRef } from 'react'
import { useInView } from '../utils/hooks'

// "Lost & found" text: starts faint and blurry, then comes into focus the
// first time it scrolls into view, like a memory coming back.
// Visitors who ask their device for less motion just see the text.
//
//   <Found>Some words</Found>
//   <Found as="p" delay={300}>A paragraph, a little later</Found>
export function Found({ as: Tag = 'span', delay = 0, className = '', children }) {
  const ref = useRef(null)
  const found = useInView(ref, 0.35)

  return (
    <Tag
      ref={ref}
      className={`found ${found ? 'is-found' : ''} ${className}`}
      style={{ '--found-delay': `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
