import { useId, type ReactNode } from 'react'
import { kinds, type ItemId, type Kind } from './data'

export type Mood = 'happy' | 'okay' | 'sad' | 'sleep' | 'dead'

export interface GrimeSpot {
  id: number
  x: number
  y: number
  r: number
  dirt: number
}

const INK = '#151833'

type Tone = 'paper' | 'deep' | 'red' | 'silver' | 'gold'

const tones: Record<Tone, [string, string]> = {
  paper: ['#f3f6ff', '#a7b6ea'],
  deep: ['#2c3270', '#1a1e4a'],
  red: ['#ff3355', '#b81d3c'],
  silver: ['#e4e9ff', '#8f9bd0'],
  gold: ['#ffd23f', '#c99a12'],
}

const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`

const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`

function Part({ d, tone = 'paper', shift = 7 }: { d: string; tone?: Tone; shift?: number }) {
  const id = useId().replace(/\W/g, '')
  const [fill, shade] = tones[tone]
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={d} fill={shade} />
        <path d={d} fill={fill} transform={`translate(${-shift} ${-shift})`} />
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    </g>
  )
}

function Ink({ d, w = 3, color = INK }: { d: string; w?: number; color?: string }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
}

function Strap({ d }: { d: string }) {
  return (
    <>
      <Ink d={d} w={10} />
      <Ink d={d} w={5} color={tones.deep[0]} />
    </>
  )
}

const behind: Partial<Record<ItemId, ReactNode>> = {
  backpack: <Part d={box(44, 128, 112, 70, 24)} tone="deep" />,
}

const front: Partial<Record<ItemId, ReactNode>> = {
  backpack: <Strap d="M72 132 Q64 160 70 190 M128 132 Q136 160 130 190" />,
  scarf: (
    <>
      <Part d="M56 133 Q100 153 144 133 L146 148 Q100 172 54 148 Z" tone="red" shift={5} />
      <Part d="M114 152 L128 192 Q120 197 110 194 L102 156 Z" tone="red" shift={4} />
      <Ink d="M60 141 Q100 159 140 141 M108 176 L123 172 M111 186 L125 182" w={2.5} color="#f3f6ff" />
      <Part d={ell(108, 155, 10, 9)} tone="red" shift={3} />
    </>
  ),
  medal: (
    <>
      <Strap d="M84 132 L100 162 L116 132" />
      <Part d={ell(100, 172, 13, 13)} tone="silver" shift={4} />
      <Ink d={ell(100, 172, 6, 6)} w={2} />
    </>
  ),
  glasses: (
    <>
      <circle cx="78" cy="91" r="16" fill="#cfe0ff" opacity="0.25" />
      <circle cx="122" cy="91" r="16" fill="#cfe0ff" opacity="0.25" />
      <Ink
        d={`${ell(78, 91, 16, 16)} ${ell(122, 91, 16, 16)} M94 89 Q100 84 106 89 M62 88 L44 84 M138 88 L156 84`}
        w={4}
      />
    </>
  ),
  shades: (
    <>
      <Part d={box(59, 79, 38, 24, 9)} tone="deep" shift={4} />
      <Part d={box(103, 79, 38, 24, 9)} tone="deep" shift={4} />
      <Ink d="M97 87 Q100 83 103 87 M59 86 L44 82 M141 86 L156 82" w={4} />
      <Ink d="M66 86 L76 86 M110 86 L120 86" w={3} color="#f3f6ff" />
    </>
  ),
  bow: (
    <>
      <Part d="M138 56 L132 78 L140 74 L146 80 Z" tone="deep" shift={3} />
      <Part d="M138 54 L114 40 Q106 54 114 68 Z" tone="deep" shift={4} />
      <Part d="M138 54 L162 40 Q170 54 162 68 Z" tone="deep" shift={4} />
      <Part d={ell(138, 54, 7, 7)} tone="deep" shift={2} />
    </>
  ),
  hat: (
    <>
      <Part d={ell(100, 50, 64, 13)} tone="deep" shift={4} />
      <Part d="M68 48 Q94 30 106 -4 Q114 16 146 18 Q122 26 132 48 Q100 56 68 48 Z" tone="deep" />
      <Part d="M70 38 Q100 46 130 38 L131 47 Q100 55 69 47 Z" tone="red" shift={2} />
    </>
  ),
  crown: (
    <>
      <Part
        d="M70 50 L72 24 L84 38 L92 12 L100 32 L108 12 L116 38 L128 24 L130 50 Q100 56 70 50 Z"
        tone="deep"
        shift={4}
      />
      <Part d={ell(100, 42, 5, 6)} tone="red" shift={2} />
    </>
  ),
  flower: (
    <>
      {[0, 72, 144, 216, 288].map((a) => (
        <Part
          key={a}
          d={ell(60 + Math.cos((a * Math.PI) / 180) * 9, 52 + Math.sin((a * Math.PI) / 180) * 9, 7, 7)}
          shift={3}
        />
      ))}
      <Part d={ell(60, 52, 5, 5)} tone="gold" shift={2} />
    </>
  ),
}

const views: Record<ItemId, string> = {
  backpack: '36 118 128 86',
  scarf: '46 124 108 78',
  medal: '74 124 52 66',
  glasses: '38 68 124 46',
  shades: '40 72 120 38',
  bow: '102 32 72 52',
  hat: '30 -10 140 76',
  crown: '64 6 72 54',
  flower: '40 32 40 40',
}

const fox = (
  <>
    <Part d="M134 172 C176 172 192 130 174 104 C170 134 152 150 130 150 Z" />
    <Part d="M174 104 C186 116 188 132 180 144 C170 132 168 118 174 104 Z" tone="deep" shift={3} />
    <Part d={box(78, 180, 18, 28, 9)} tone="deep" shift={4} />
    <Part d={box(104, 180, 18, 28, 9)} tone="deep" shift={4} />
    <Part d={ell(100, 160, 42, 36)} />
    <Ink d="M86 140 L91 148 L96 141 L101 149 L106 141 L111 148" w={2.5} />
    <Part d="M50 74 L58 22 L94 50 Z" />
    <Part d="M150 74 L142 22 L106 50 Z" />
    <Part d="M61 60 L64 36 L82 50 Z" tone="deep" shift={3} />
    <Part d="M139 60 L136 36 L118 50 Z" tone="deep" shift={3} />
    <Part d={ell(100, 92, 58, 50)} />
    <Ink d="M44 98 L34 104 L45 108 M156 98 L166 104 L155 108" w={3} />
  </>
)

const sahur = (
  <>
    <Part d={box(84, 186, 10, 24, 5)} tone="deep" shift={3} />
    <Part d={box(106, 186, 10, 24, 5)} tone="deep" shift={3} />
    <Ink d="M58 132 L34 162" w={9} />
    <Ink d="M58 132 L34 162" w={4} color={tones.paper[1]} />
    <Part d={box(56, 34, 88, 160, 22)} />
    <Ink d="M70 150 Q74 170 70 186 M128 60 Q124 72 128 84 M126 150 Q131 166 127 180" w={2.5} />
    <Part d={ell(100, 36, 44, 12)} shift={3} />
    <Ink d={`${ell(100, 36, 28, 7)} ${ell(100, 36, 12, 3)}`} w={2} />
    <Ink d="M142 132 L166 118" w={9} />
    <Ink d="M142 132 L166 118" w={4} color={tones.paper[1]} />
    <Part d="M160 152 L170 154 L190 70 Q188 54 174 56 Z" tone="deep" shift={4} />
    <Part d={ell(166, 120, 7, 7)} shift={3} />
  </>
)

const dragon = (
  <>
    <Part d="M62 142 L20 110 L30 136 L16 150 L40 156 L62 164 Z" tone="deep" shift={5} />
    <Part d="M138 142 L180 110 L170 136 L184 150 L160 156 L138 164 Z" tone="deep" shift={5} />
    <Part d="M134 176 C180 178 196 140 182 110 L172 124 C176 146 156 158 132 156 Z" />
    <Part d="M182 110 L196 98 L189 122 Z" tone="deep" shift={3} />
    <Part d={box(78, 180, 18, 28, 9)} tone="deep" shift={4} />
    <Part d={box(104, 180, 18, 28, 9)} tone="deep" shift={4} />
    <Part d={ell(100, 160, 42, 36)} />
    <Ink d="M80 152 Q100 158 120 152 M78 166 Q100 172 122 166 M82 180 Q100 186 118 180" w={2.5} />
    <Part d="M70 52 Q58 22 74 10 Q74 34 86 46 Z" tone="deep" shift={3} />
    <Part d="M130 52 Q142 22 126 10 Q126 34 114 46 Z" tone="deep" shift={3} />
    <Part d={ell(100, 92, 58, 50)} />
    <Part d="M92 44 L100 28 L108 44 Z" tone="deep" shift={3} />
    <Part d={ell(100, 114, 30, 18)} shift={4} />
  </>
)

const bodies: Record<Kind, ReactNode> = { fox, sahur, dragon }

const outlines: Record<Kind, string[]> = {
  fox: [
    'M134 172 C176 172 192 130 174 104 C170 134 152 150 130 150 Z',
    ell(100, 160, 42, 36),
    'M50 74 L58 22 L94 50 Z',
    'M150 74 L142 22 L106 50 Z',
    ell(100, 92, 58, 50),
  ],
  sahur: [box(56, 34, 88, 160, 22), ell(100, 36, 44, 12)],
  dragon: [
    'M62 142 L20 110 L30 136 L16 150 L40 156 L62 164 Z',
    'M138 142 L180 110 L170 136 L184 150 L160 156 L138 164 Z',
    'M134 176 C180 178 196 140 182 110 L172 124 C176 146 156 158 132 156 Z',
    ell(100, 160, 42, 36),
    ell(100, 92, 58, 50),
  ],
}

const anchors: Record<Kind, [number, number][]> = {
  fox: [
    [78, 70],
    [124, 74],
    [100, 104],
    [56, 100],
    [146, 102],
    [88, 158],
    [114, 172],
    [162, 140],
    [70, 48],
  ],
  sahur: [
    [80, 60],
    [120, 72],
    [100, 104],
    [74, 128],
    [126, 140],
    [100, 160],
    [82, 182],
    [118, 186],
    [100, 40],
  ],
  dragon: [
    [80, 72],
    [122, 76],
    [100, 110],
    [56, 104],
    [88, 160],
    [114, 174],
    [158, 150],
    [42, 140],
    [168, 132],
  ],
}

export function makeGrime(kind: Kind, count: number): GrimeSpot[] {
  const jitter = () => Math.random() * 12 - 6
  return [...anchors[kind]]
    .sort(() => Math.random() - 0.5)
    .slice(0, count)
    .map(([x, y], id) => ({ id, x: x + jitter(), y: y + jitter(), r: 24 + Math.random() * 10, dirt: 1 }))
}

const meshes = [
  { size: 6, turn: 45, d: 'M0 3 H6 M3 0 V6', w: 1 },
  { size: 7, turn: 30, d: 'M0 3.5 H7', w: 1.6 },
  { size: 4, turn: 0, d: 'M0 2 H4 M2 0 V4', w: 0.8 },
]

function Grime({ kind, spots }: { kind: Kind; spots: GrimeSpot[] }) {
  const id = useId().replace(/\W/g, '')
  return (
    <>
      <defs>
        <clipPath id={`${id}clip`}>
          {outlines[kind].map((d) => (
            <path key={d} d={d} />
          ))}
        </clipPath>
        <radialGradient id={`${id}fade`}>
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        {meshes.map((m, i) => (
          <pattern
            key={i}
            id={`${id}p${i}`}
            width={m.size}
            height={m.size}
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${m.turn})`}
          >
            <path d={m.d} stroke="#4a4e5a" strokeWidth={m.w} />
          </pattern>
        ))}
        {spots.map((s) => (
          <mask key={s.id} id={`${id}m${s.id}`}>
            <circle cx={s.x} cy={s.y} r={s.r} fill={`url(#${id}fade)`} />
          </mask>
        ))}
      </defs>
      <g clipPath={`url(#${id}clip)`}>
        {spots.map((s) => (
          <g key={s.id} mask={`url(#${id}m${s.id})`} opacity={s.dirt * 0.85}>
            <rect x={s.x - s.r} y={s.y - s.r} width={s.r * 2} height={s.r * 2} fill="#5a5e6a" opacity="0.18" />
            <rect x={s.x - s.r} y={s.y - s.r} width={s.r * 2} height={s.r * 2} fill={`url(#${id}p${s.id % 3})`} />
            {outlines[kind].map((d) => (
              <path key={d} d={d} fill="none" stroke="#3e424d" strokeWidth="16" opacity="0.3" />
            ))}
            {outlines[kind].map((d) => (
              <path key={d} d={d} fill="none" stroke={`url(#${id}p${s.id % 3})`} strokeWidth="12" />
            ))}
          </g>
        ))}
      </g>
    </>
  )
}

const mouths: Record<Mood, string> = {
  happy: 'M92 114 Q100 128 108 114 Z',
  okay: 'M92 114 Q96 119 100 114 Q104 119 108 114',
  sad: 'M93 121 Q100 113 107 121',
  sleep: 'M96 117 L104 117',
  dead: 'M92 118 L108 118',
}

function HeartEye({ x }: { x: number }) {
  return (
    <g>
      <path
        d={`M${x} 102 L${x - 11} 90 Q${x - 15} 80 ${x - 7} 79 Q${x - 2} 79 ${x} 85 Q${x + 2} 79 ${x + 7} 79 Q${x + 15} 80 ${x + 11} 90 Z`}
        fill="#c9566a"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx={x - 5} cy="85" r="2.5" fill="#fff" />
    </g>
  )
}

function Eye({ x, accent }: { x: number; accent: string }) {
  return (
    <g>
      <ellipse cx={x} cy="92" rx="9" ry="10.5" fill={INK} />
      <ellipse cx={x} cy="96" rx="6" ry="5" fill={accent} />
      <circle cx={x + 3} cy="87.5" r="3.4" fill="#fff" />
      <circle cx={x - 3} cy="97" r="1.6" fill="#fff" opacity="0.85" />
    </g>
  )
}

function Face({ mood, accent, smitten }: { mood: Mood; accent: string; smitten: boolean }) {
  const blush = useId().replace(/\W/g, '')
  return (
    <>
      <radialGradient id={blush}>
        <stop offset="0" stopColor="#f08a9b" stopOpacity="0.75" />
        <stop offset="1" stopColor="#f08a9b" stopOpacity="0" />
      </radialGradient>
      {mood === 'dead' ? (
        <Ink d="M70 84 L86 100 M86 84 L70 100 M114 84 L130 100 M130 84 L114 100" w={4} />
      ) : mood === 'sleep' ? (
        <Ink d="M66 92 Q78 100 90 92 M110 92 Q122 100 134 92" w={4} />
      ) : smitten ? (
        <g className="eyes">
          <HeartEye x={78} />
          <HeartEye x={122} />
        </g>
      ) : (
        <g className="eyes">
          <Eye x={78} accent={accent} />
          <Eye x={122} accent={accent} />
        </g>
      )}
      <ellipse cx="64" cy="109" rx="11" ry="6.5" fill={`url(#${blush})`} />
      <ellipse cx="136" cy="109" rx="11" ry="6.5" fill={`url(#${blush})`} />
      <circle cx="61" cy="107" r="1.5" fill="#fff" opacity="0.8" />
      <circle cx="133" cy="107" r="1.5" fill="#fff" opacity="0.8" />
      <path d="M96.5 106 L103.5 106 L100 110 Z" fill={INK} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path
        d={mouths[mood]}
        fill={mood === 'happy' ? INK : 'none'}
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  )
}

export function Gear({ id }: { id: ItemId }) {
  return (
    <svg className="gear" viewBox={views[id]}>
      {behind[id]}
      {front[id]}
    </svg>
  )
}

export function Poop() {
  return (
    <svg className="poop" viewBox="0 0 40 40">
      <Part d={ell(20, 32, 16, 7)} tone="deep" shift={3} />
      <Part d={ell(20, 24, 12, 6)} tone="deep" shift={3} />
      <Part d="M12 18 Q20 2 26 12 Q30 18 20 19 Z" tone="deep" shift={2} />
      <circle cx="16" cy="24" r="1.8" fill="#f3f6ff" />
      <circle cx="24" cy="24" r="1.8" fill="#f3f6ff" />
    </svg>
  )
}

export function Grave() {
  return (
    <svg className="grave" viewBox="0 0 100 112">
      <Part d="M18 100 L18 42 Q18 10 50 10 Q82 10 82 42 L82 100 Z" />
      <Ink d="M50 30 L50 70 M36 44 L64 44" w={5} />
      <Part d={box(6, 96, 88, 14, 4)} tone="deep" shift={3} />
    </svg>
  )
}

export default function Pet({
  kind = 'fox',
  worn = [],
  mood = 'okay',
  smitten = false,
  grime = [],
}: {
  kind?: Kind
  worn?: ItemId[]
  mood?: Mood
  smitten?: boolean
  grime?: GrimeSpot[]
}) {
  const accent = kinds.find((k) => k.id === kind)?.accent ?? kinds[0].accent
  return (
    <svg className={`pet ${mood}`} viewBox="0 0 200 220">
      <ellipse cx="100" cy="210" rx="52" ry="7" fill={INK} opacity="0.35" />
      {worn.map((id) => behind[id] && <g key={id}>{behind[id]}</g>)}
      {bodies[kind]}
      <Face mood={mood} accent={accent} smitten={smitten} />
      {worn.map((id) => front[id] && <g key={id}>{front[id]}</g>)}
      {grime.length > 0 && <Grime kind={kind} spots={grime} />}
    </svg>
  )
}
