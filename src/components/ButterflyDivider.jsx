// A small hand-drawn butterfly on a dotted flight path, used between sections.
// Its wings flutter gently (not for visitors who ask for less motion).
export function ButterflyDivider() {
  return (
    <div className="butterfly-divider" aria-hidden="true">
      <svg viewBox="0 0 320 60" width="320" height="60">
        {/* dotted flight path */}
        <path
          d="M 8 44 C 60 10, 110 56, 160 30 S 260 12, 312 36"
          fill="none"
          stroke="var(--border-purple)"
          strokeWidth="2"
          strokeDasharray="2 8"
          strokeLinecap="round"
          opacity="0.55"
        />
        <g transform="translate(160 28)">
          <g className="butterfly-wings">
            {/* left wings */}
            <path
              d="M 0 0 C -6 -16, -24 -20, -24 -8 C -24 2, -10 4, 0 0 Z"
              fill="var(--lavender)"
              stroke="var(--deep-plum)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M 0 1 C -12 4, -18 14, -10 17 C -4 19, -1 10, 0 1 Z"
              fill="#CDB8EE"
              stroke="var(--deep-plum)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* right wings */}
            <path
              d="M 0 0 C 6 -16, 24 -20, 24 -8 C 24 2, 10 4, 0 0 Z"
              fill="var(--lavender)"
              stroke="var(--deep-plum)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M 0 1 C 12 4, 18 14, 10 17 C 4 19, 1 10, 0 1 Z"
              fill="#CDB8EE"
              stroke="var(--deep-plum)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </g>
          {/* body + antennae */}
          <path d="M 0 -6 L 0 12" stroke="var(--deep-plum)" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M 0 -6 C -2 -12, -5 -15, -7 -16 M 0 -6 C 2 -12, 5 -15, 7 -16"
            fill="none"
            stroke="var(--deep-plum)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}
