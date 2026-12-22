// A hill with a row of hand-drawn style flowers that grow when it scrolls into view.
// It sits between Events and Support Us; the hill's colour matches Support Us.

const LINE = 'var(--ribbon-purple)'
const LEAF = '#B99AE0'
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

// x position, stem height, petal colour
const FLOWERS = [
  [45, 70, '#F7F0FC'],
  [125, 105, '#CDB0EC'],
  [210, 80, '#E9DCF7'],
  [295, 125, '#B48DDD'],
  [385, 95, '#F7F0FC'],
  [475, 140, '#CDB0EC'],
  [565, 100, '#E9DCF7'],
  [655, 130, '#B48DDD'],
  [745, 90, '#F7F0FC'],
  [835, 115, '#CDB0EC'],
  [925, 75, '#E9DCF7'],
]

function Flower({ x, height, color, delay, flip }) {
  const base = hillY(x) + 4
  const top = base - height
  const r = 9 + height / 20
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
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <g className="flower-leaf">
        <path d={leaf} fill={LEAF} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
        <path d={vein} fill="none" stroke={LINE} strokeWidth="1.3" strokeLinecap="round" />
      </g>
      <g className="flower-head">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d={`M ${x} ${top} C ${x - r * 0.9} ${top - r * 0.6}, ${x - r * 0.6} ${top - r * 1.7}, ${x} ${top - r * 1.6} C ${x + r * 0.6} ${top - r * 1.7}, ${x + r * 0.9} ${top - r * 0.6}, ${x} ${top} Z`}
            transform={`rotate(${angle} ${x} ${top})`}
            fill={color}
            stroke={LINE}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        ))}
        <circle cx={x} cy={top} r={r * 0.42} fill="var(--title-purple)" stroke={LINE} strokeWidth="2" />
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
          <feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#flower-sketch)">
        {FLOWERS.map(([x, height, color], i) => (
          <Flower key={x} x={x} height={height} color={color} delay={i * 0.12} flip={i % 2 === 1} />
        ))}
        <path d={hillPath} fill="var(--ribbon-purple)" />
        <path d={TUFTS.join(' ')} fill="none" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  )
}
