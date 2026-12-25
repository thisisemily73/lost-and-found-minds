// Hand-drawn hill of forget-me-nots (a symbol of Alzheimer's and dementia
// awareness) that grow when it scrolls into view.
// It sits between Events and Support Us; the hill's colour matches Support Us.

const LINE = 'var(--deep-plum)'
const LEAF = '#A8BBA0' // soft sage
const CENTER = 'var(--gold)'
const W = 1000
const H = 260
const hillY = (x) => 215 - 45 * Math.sin((Math.PI * x) / W) // top of the hill at x

const hillPath = (() => {
  let d = `M -10 ${hillY(0)}`
  for (let x = 20; x <= W; x += 20) d += ` L ${x} ${hillY(x).toFixed(1)}`
  return `${d} L ${W + 10} ${hillY(W)} L ${W + 10} ${H + 10} L -10 ${H + 10} Z`
})()

// little grass tufts along the top of the hill
const TUFTS = Array.from({ length: 24 }, (_, i) => 20 + i * 41.5).map((x) => {
  const y = hillY(x) + 2
  return `M ${x - 6} ${y - 7} L ${x - 2} ${y} M ${x} ${y - 10} L ${x + 1} ${y} M ${x + 7} ${y - 6} L ${x + 3} ${y}`
})

// x position, stem height, petal colour (soft lavenders and periwinkles)
const FLOWERS = [
  [45, 70, '#C9B8EE'],
  [125, 105, '#A894E0'],
  [210, 80, '#DCCFF5'],
  [295, 125, '#9C86D8'],
  [385, 95, '#C9B8EE'],
  [475, 140, '#A894E0'],
  [565, 100, '#DCCFF5'],
  [655, 130, '#9C86D8'],
  [745, 90, '#C9B8EE'],
  [835, 115, '#A894E0'],
  [925, 75, '#DCCFF5'],
]

// one forget-me-not bloom: five separate round petals that just touch,
// a white ring and a gold centre
function Bloom({ cx, cy, r, color }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => {
        const a = ((angle - 90) * Math.PI) / 180
        return (
          <circle
            key={angle}
            cx={cx + Math.cos(a) * r * 0.6}
            cy={cy + Math.sin(a) * r * 0.6}
            r={r * 0.4}
            fill={color}
            stroke={LINE}
            strokeWidth="1.6"
          />
        )
      })}
      <circle cx={cx} cy={cy} r={r * 0.3} fill="#fff" stroke={LINE} strokeWidth="1.3" />
      <circle cx={cx} cy={cy} r={r * 0.17} fill={CENTER} />
    </g>
  )
}

function Flower({ x, height, color, delay, flip }) {
  const base = hillY(x) + 4
  const top = base - height
  const r = 10 + height / 20
  // leaf attached partway up the stem, alternating sides
  const ly = base - height * 0.38
  const s = flip ? -1 : 1
  const leaf = `M ${x} ${ly} Q ${x + 14 * s} ${ly - 17} ${x + 30 * s} ${ly - 13} Q ${x + 17 * s} ${ly + 3} ${x} ${ly} Z`
  const vein = `M ${x + 2 * s} ${ly - 1} Q ${x + 15 * s} ${ly - 8} ${x + 25 * s} ${ly - 11}`

  return (
    <g className="flower" style={{ '--delay': `${delay}s` }}>
      <path
        className="flower-stem"
        d={`M ${x} ${base} C ${x - 7} ${base - height / 2}, ${x + 7} ${top + height / 3}, ${x} ${top}`}
        pathLength="1"
        stroke={LINE}
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <g className="flower-leaf">
        <path d={leaf} fill={LEAF} stroke={LINE} strokeWidth="1.8" strokeLinejoin="round" />
        <path d={vein} fill="none" stroke={LINE} strokeWidth="1.2" strokeLinecap="round" />
      </g>
      <g className="flower-head">
        <Bloom cx={x} cy={top} r={r} color={color} />
      </g>
    </g>
  )
}

export function Flowers({ grown }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={`flowers ${grown ? 'is-grown' : ''}`}
      aria-hidden="true"
    >
      <defs>
        {/* makes the lines slightly wobbly, like they were drawn by hand */}
        <filter id="flower-sketch" filterUnits="userSpaceOnUse" x="-20" y="0" width={W + 40} height={H + 20}>
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#flower-sketch)">
        {FLOWERS.map(([x, height, color], i) => (
          <Flower key={x} x={x} height={height} color={color} delay={i * 0.12} flip={i % 2 === 1} />
        ))}
        <path d={hillPath} fill="var(--deep-plum)" />
        <path d={TUFTS.join(' ')} fill="none" stroke="#4A3363" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}

// A single forget-me-not, used where an event has no flyer yet.
export function ForgetMeNot({ size = 80 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <path d="M 50 96 C 46 80, 54 66, 50 50" fill="none" stroke={LINE} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 50 74 Q 64 62 76 66 Q 66 78 50 74 Z" fill={LEAF} stroke={LINE} strokeWidth="1.6" strokeLinejoin="round" />
      <Bloom cx={50} cy={32} r={20} color="#A894E0" />
    </svg>
  )
}
