import { Layers2, Plane, TrainFront, BedDouble, BusFront, Globe2, MapPinned } from 'lucide-react'

const surface =
  'M264 -98 Q280 -106 296 -98 L470 -11 Q492 0 470 11 L296 98 Q280 106 264 98 L90 11 Q68 0 90 -11Z'
const edge =
  'M79 0 Q79 6 90 11 L264 98 Q280 106 296 98 L470 11 Q481 6 481 0 V20 Q481 26 470 31 L296 118 Q280 126 264 118 L90 31 Q79 26 79 20Z'
const palettes = {
  base: ['#737373', '#2e2e2e', '#171717', '#1a1a1a', '#626262', '#090909'],
  core: ['#ffc581', '#ff7020', '#f44806', '#fc4d06', '#ffa45b', '#ce3400'],
}
type Layer = keyof typeof palettes
function Materials() {
  return (
    <defs>
      {Object.entries(palettes).map(([id, c]) => (
        <g key={id}>
          <linearGradient id={id + 'Face'} x2=".8" y2="1">
            <stop stopColor={c[0]} />
            <stop offset=".62" stopColor={c[1]} />
            <stop offset="1" stopColor={c[2]} />
          </linearGradient>
          <linearGradient id={id + 'Edge'}>
            {[0, 0.025, 0.46, 0.5, 0.54, 0.97, 1].map((x, i) => (
              <stop key={x} offset={x} stopColor={[c[5], c[3], c[3], c[4], c[5], c[5], c[3]][i]} />
            ))}
          </linearGradient>
        </g>
      ))}
      <pattern id="grid" width="22" height="11" patternUnits="userSpaceOnUse">
        <path d="M0 0L22 11M22 0L0 11" stroke="white" opacity=".35" strokeWidth=".65" />
      </pattern>
      <pattern id="fins" width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M1 0V5" stroke="black" strokeWidth="1.5" opacity=".6" />
      </pattern>
      <linearGradient id="ivory" x2="1" y2="1">
        <stop stopColor="#fff" />
        <stop offset="1" stopColor="#e9e9e9" />
      </linearGradient>
      <linearGradient id="orange" x2="1" y2="1">
        <stop stopColor="#ffb464" />
        <stop offset="1" stopColor="#ff6418" />
      </linearGradient>
      {['ivoryEdge', 'orangeEdge'].map((id, i) => (
        <linearGradient key={id} id={id}>
          <stop stopColor={i ? '#dc4806' : '#b8b8b8'} />
          <stop offset=".32" stopColor={i ? '#fc5710' : '#e0e0e0'} />
          <stop offset=".39" stopColor={i ? '#ffa464' : '#f7f7f7'} />
          <stop offset=".46" stopColor={i ? '#d24100' : '#a8a8a8'} />
        </linearGradient>
      ))}
      <filter id="soft" x="-35%" y="-70%" width="170%" height="260%">
        <feGaussianBlur stdDeviation="13" />
      </filter>
      <radialGradient id="shade">
        <stop stopOpacity=".45" />
        <stop offset="1" stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}
// Six individually raised keys on the same isometric grid as the two lower plates.
function Apps() {
  return [Globe2, Plane, BedDouble, TrainFront, MapPinned, BusFront].map((Icon, i) => {
    const u = ((i % 3) - 1) * 69
    const v = i < 3 ? -52 : 52
    const active = i === 1
    return (
      <g key={i} transform={`translate(${280 + u - v} ${(u + v) / 2})`}>
        <g className="app-key" style={{ transitionDelay: i * 28 + 'ms' }}>
          <path
            d="M-73.2 8.5V24.5Q-73 27.5 -69 29.5L-27 50.5Q-17 55.5 -7 50.5L69 12.5Q73 10.5 73.2 7.5V-8.5L0 -12Z"
            fill={active ? 'url(#orangeEdge)' : 'url(#ivoryEdge)'}
          />
          <g transform="matrix(1 .5 -1 .5 0 0)">
            <rect
              x="-31"
              y="-48"
              width="62"
              height="96"
              rx="10"
              fill={active ? 'url(#orange)' : 'url(#ivory)'}
              stroke="#fff"
              strokeWidth="1.3"
            />
            <rect
              x="-27"
              y="-44"
              width="54"
              height="88"
              rx="7"
              fill="none"
              stroke={active ? '#e94e05' : '#bbbbbb'}
              opacity=".55"
              strokeWidth=".7"
            />
            <Icon
              x="-17"
              y="-17"
              size={34}
              strokeWidth={2.1}
              color={active ? '#211005' : '#282828'}
            />
          </g>
        </g>
      </g>
    )
  })
}
function Plate({ id }: { id: Layer }) {
  return (
    <>
      <path
        d={edge}
        fill={'url(#' + id + 'Edge)'}
        stroke={id === 'core' ? '#e54800' : '#101010'}
        strokeWidth=".85"
      />
      {id === 'base' && <path d={edge} fill="url(#fins)" />}
      <path
        d={surface}
        fill={'url(#' + id + 'Face)'}
        stroke={id === 'core' ? '#ff9d5e' : '#6c6c6c'}
      />
      <path d={surface} fill="url(#grid)" />
      <path d={surface} fill="url(#shade)" />
      <path
        d={surface}
        fill="none"
        transform="translate(22.4 0) scale(.92)"
        stroke="white"
        opacity=".65"
        strokeWidth=".9"
      />
      <path
        d="M80 1 Q81 7 91 12 L264 99 Q280 107 296 99 L469 12 Q479 7 480 1"
        stroke="white"
        strokeOpacity=".7"
        strokeWidth="1.6"
        fill="none"
      />
      {[
        [121, 0],
        [439, 0],
        [280, 80],
        [280, -80],
      ].map(([x, y]) => (
        <g key={x + ':' + y} transform={'translate(' + x + ' ' + y + ')'}>
          <ellipse rx="5" ry="3" cy="1" fill="#fff" opacity=".55" />
          <ellipse rx="5" ry="2.7" fill="#272727" />
          <path d="M-2 1L2 -1" stroke="#fff" />
        </g>
      ))}
      <g fill="none" stroke="#fff" opacity=".68" transform="matrix(1 .5 -1 .5 280 0)">
        <rect x="-50" y="-50" width="100" height="100" rx="8" />
        <rect x="-40" y="-40" width="80" height="80" rx="6" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={'M' + (i * 8 - 40) + ' 51v24M51 ' + (i * 8 - 40) + 'h24'} />
        ))}
      </g>
      {id === 'base' &&
        [0, 1, 2].map((n) => (
          <path
            key={n}
            d={'M' + (120 + n * 12) + ' ' + (36 + n * 6) + 'l6 3'}
            stroke={n ? '#ccc' : '#ff742e'}
            strokeLinecap="round"
            strokeWidth="3"
          />
        ))}
    </>
  )
}
export default function Stack() {
  return (
    <button type="button" className="assembly">
      <span className="stack-scene" aria-hidden="true">
        <svg viewBox="0 0 560 480">
          <Materials />
          <g fill="none" stroke="var(--accent)" opacity=".32" strokeWidth=".85">
            <path
              strokeDasharray="4 5"
              d="M0 203L402 2M0 290L540 20M60 444L560 194M20 360L560 90M10 145L550 415M0 65L558 344M40 265L470 480M180 0L560 190"
            />
            {[
              [68, 78],
              [505, 112],
              [55, 344],
              [468, 415],
              [182, 453],
              [388, 38],
            ].map(([x, y]) => (
              <path
                key={x}
                transform={'translate(' + x + ' ' + y + ')'}
                d="M-5 0H5M0 -5V5"
                strokeWidth="1.6"
              />
            ))}
          </g>
          <path
            d={surface}
            transform="translate(0 371)"
            filter="url(#soft)"
            fill="#161616"
            opacity=".28"
          />
          <g data-guides="">
            {[95, 465, 280].map((x) => (
              <path
                key={x}
                d={'M' + x + ' ' + (x === 280 ? 35 : 130) + 'v210'}
                stroke="currentColor"
                opacity=".48"
                strokeDasharray="4 5"
              />
            ))}
          </g>
        </svg>
        {(['base', 'core', 'top'] as const).map((id, i) => (
          <svg key={id} viewBox="0 0 560 480" className={'plane plane-' + id}>
            <g data-plate={i}>
              {id === 'top' ? <Apps /> : <Plate id={id} />}
              {i < 2 && (
                <path d="M280 103v-86" stroke="white" strokeDasharray="3 5" opacity=".65" />
              )}
            </g>
          </svg>
        ))}
        <svg viewBox="0 0 560 480" className="labels">
          <g data-guides="">
            {(
              [
                ['Apps', 431, 119, 1],
                ['Platform', 145, 233, -1],
                ['Infra', 409, 363, 1],
              ] as const
            ).map(([label, x, y, dir]) => (
              <g key={label} transform={'translate(' + x + ' ' + y + ')'}>
                <path
                  d={'M0 0l' + dir * 42 + ' -42h' + dir * 62}
                  stroke="currentColor"
                  opacity=".58"
                  fill="none"
                />
                <circle r="4.3" stroke="white" fill="#ff5400" strokeWidth="1.5" />
                <text
                  x={dir * 104}
                  y="-51"
                  textAnchor={dir === 1 ? 'end' : 'start'}
                  fontSize="16"
                  fontWeight="600"
                  fill="currentColor"
                  fontFamily="monospace"
                >
                  {label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </span>
      <span className="stack-action">
        <Layers2 size={16} />
        <span data-action="">Collapse</span>
        <span className="sr-only"> frontend layers</span>
      </span>
    </button>
  )
}
