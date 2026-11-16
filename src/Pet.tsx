const mouths = {
  happy: 'M88 116 Q100 134 112 116 Z',
  okay: 'M90 117 Q100 125 110 117',
  sad: 'M90 122 Q100 113 110 122',
  sleep: 'M95 119 Q100 122 105 119',
  dead: 'M90 120 L110 120',
}

const petals = [0, 72, 144, 216, 288].map((a) => [Math.cos((a * Math.PI) / 180) * 9, Math.sin((a * Math.PI) / 180) * 9])

const behind = {
  backpack: <rect x="44" y="128" width="112" height="70" rx="24" fill="url(#red)" />,
}

const front = {
  backpack: (
    <path d="M72 132 Q64 160 70 190 M128 132 Q136 160 130 190" stroke="#b72f35" strokeWidth="7" fill="none" strokeLinecap="round" />
  ),
  scarf: (
    <g>
      <path d="M56 133 Q100 153 144 133 L146 148 Q100 172 54 148 Z" fill="url(#red)" />
      <path d="M60 140 Q100 158 140 140" stroke="#fff" strokeWidth="3" opacity="0.5" fill="none" />
      <path d="M114 152 L128 192 Q120 197 110 194 L102 156 Z" fill="url(#red)" />
      <path d="M108 176 L124 172 M112 186 L126 182" stroke="#fff" strokeWidth="3" opacity="0.5" />
      <ellipse cx="108" cy="155" rx="10" ry="9" fill="#e5484d" />
    </g>
  ),
  medal: (
    <g>
      <path d="M84 132 L100 164 L116 132" stroke="url(#blue)" strokeWidth="8" fill="none" strokeLinejoin="round" />
      <circle cx="100" cy="172" r="13" fill="url(#gold)" />
      <circle cx="100" cy="172" r="7" fill="none" stroke="#fff" strokeWidth="2" opacity="0.7" />
    </g>
  ),
  glasses: (
    <g stroke="#2b2d4a" strokeWidth="4" strokeLinecap="round">
      <circle cx="78" cy="90" r="16" fill="#cfe9ff" fillOpacity="0.35" />
      <circle cx="122" cy="90" r="16" fill="#cfe9ff" fillOpacity="0.35" />
      <path d="M94 89 Q100 84 106 89 M62 88 L44 84 M138 88 L156 84" fill="none" />
    </g>
  ),
  shades: (
    <g>
      <rect x="59" y="78" width="38" height="25" rx="11" fill="url(#shade)" />
      <rect x="103" y="78" width="38" height="25" rx="11" fill="url(#shade)" />
      <path d="M97 87 Q100 83 103 87 M59 86 L44 82 M141 86 L156 82" stroke="#1d2036" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M66 84 L74 84 M110 84 L118 84" stroke="#fff" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
    </g>
  ),
  bow: (
    <g>
      <path d="M138 54 L116 40 Q108 54 116 68 Z M138 54 L160 40 Q168 54 160 68 Z" fill="url(#pink)" />
      <circle cx="138" cy="54" r="7" fill="#ef5f93" />
    </g>
  ),
  cap: (
    <g>
      <path d="M64 60 Q66 22 100 20 Q134 22 136 60 Z" fill="url(#blue)" />
      <ellipse cx="120" cy="58" rx="36" ry="8" fill="#2a6fc4" />
      <circle cx="100" cy="21" r="5" fill="#2a6fc4" />
      <path d="M78 34 Q88 26 98 26" stroke="#fff" strokeWidth="4" opacity="0.4" fill="none" strokeLinecap="round" />
    </g>
  ),
  crown: (
    <g>
      <path d="M72 48 L74 18 L88 32 L100 10 L112 32 L126 18 L128 48 Z" fill="url(#gold)" />
      <circle cx="100" cy="38" r="5" fill="#e5484d" />
      <circle cx="84" cy="40" r="3.5" fill="#4f9cff" />
      <circle cx="116" cy="40" r="3.5" fill="#4f9cff" />
    </g>
  ),
  flower: (
    <g>
      {petals.map(([x, y], i) => (
        <circle key={i} cx={60 + x} cy={52 + y} r="7" fill="#fff6d6" />
      ))}
      <circle cx="60" cy="52" r="6" fill="url(#gold)" />
    </g>
  ),
}

const fox = (
  <>
    <path d="M134 172 C176 172 192 130 174 104 C170 134 152 150 130 150 Z" fill="url(#fur)" />
    <path d="M174 104 C186 116 188 132 180 144 C170 132 168 118 174 104 Z" fill="url(#cream)" />
    <rect x="78" y="180" width="18" height="28" rx="9" fill="url(#paw)" />
    <rect x="104" y="180" width="18" height="28" rx="9" fill="url(#paw)" />
    <ellipse cx="100" cy="160" rx="42" ry="36" fill="url(#fur)" />
    <ellipse cx="100" cy="166" rx="26" ry="24" fill="url(#cream)" />
    <path d="M50 74 L58 22 L94 50 Z M150 74 L142 22 L106 50 Z" fill="url(#fur)" />
    <path d="M61 60 L64 36 L82 50 Z M139 60 L136 36 L118 50 Z" fill="#ff8a9a" />
    <ellipse cx="100" cy="92" rx="58" ry="50" fill="url(#fur)" />
    <ellipse cx="78" cy="112" rx="26" ry="20" fill="url(#cream)" />
    <ellipse cx="122" cy="112" rx="26" ry="20" fill="url(#cream)" />
    <ellipse cx="78" cy="60" rx="18" ry="8" fill="#fff" opacity="0.35" transform="rotate(-20 78 60)" />
  </>
)

const sahur = (
  <>
    <rect x="84" y="186" width="10" height="24" rx="5" fill="url(#paw)" />
    <rect x="106" y="186" width="10" height="24" rx="5" fill="url(#paw)" />
    <path d="M58 132 L34 162" stroke="#8a5a32" strokeWidth="8" strokeLinecap="round" />
    <rect x="56" y="34" width="88" height="160" rx="22" fill="url(#wood)" />
    <ellipse cx="100" cy="36" rx="44" ry="12" fill="#ecc28c" />
    <ellipse cx="100" cy="36" rx="30" ry="7" fill="none" stroke="#c9915a" strokeWidth="2" />
    <ellipse cx="100" cy="36" rx="14" ry="3" fill="none" stroke="#c9915a" strokeWidth="2" />
    <path d="M70 150 Q74 170 70 186 M128 60 Q124 72 128 84 M126 150 Q131 166 127 180" stroke="#8a5a32" strokeWidth="3" opacity="0.35" fill="none" strokeLinecap="round" />
    <path d="M142 132 L166 118" stroke="#8a5a32" strokeWidth="8" strokeLinecap="round" />
    <path d="M160 152 L170 154 L190 70 Q188 54 174 56 Z" fill="url(#bat)" />
    <circle cx="166" cy="120" r="7" fill="#b07a45" />
  </>
)

const dragon = (
  <>
    <path d="M62 142 L20 110 L30 136 L16 150 L40 156 L62 164 Z M138 142 L180 110 L170 136 L184 150 L160 156 L138 164 Z" fill="url(#wing)" />
    <path d="M134 176 C180 178 196 140 182 110 L172 124 C176 146 156 158 132 156 Z" fill="url(#scale)" />
    <path d="M182 110 L194 100 L188 120 Z" fill="#7d5fe0" />
    <rect x="78" y="180" width="18" height="28" rx="9" fill="url(#claw)" />
    <rect x="104" y="180" width="18" height="28" rx="9" fill="url(#claw)" />
    <ellipse cx="100" cy="160" rx="42" ry="36" fill="url(#scale)" />
    <ellipse cx="100" cy="166" rx="26" ry="24" fill="url(#belly)" />
    <path d="M80 158 Q100 164 120 158 M78 172 Q100 178 122 172" stroke="#e0b94f" strokeWidth="3" fill="none" />
    <path d="M70 52 Q58 22 74 12 Q74 34 86 46 Z M130 52 Q142 22 126 12 Q126 34 114 46 Z" fill="url(#horn)" />
    <ellipse cx="100" cy="92" rx="58" ry="50" fill="url(#scale)" />
    <path d="M92 44 L100 30 L108 44 Z" fill="#7d5fe0" />
    <ellipse cx="100" cy="114" rx="34" ry="20" fill="#b9f2a6" />
    <ellipse cx="78" cy="60" rx="18" ry="8" fill="#fff" opacity="0.35" transform="rotate(-20 78 60)" />
  </>
)

const bodies = { fox, sahur, dragon }

function Face({ mood }) {
  return (
    <>
      {mood === 'dead' ? (
        <path d="M70 82 L86 98 M86 82 L70 98 M114 82 L130 98 M130 82 L114 98" stroke="#2b2d4a" strokeWidth="4" strokeLinecap="round" />
      ) : mood === 'sleep' ? (
        <path d="M68 90 Q78 98 88 90 M112 90 Q122 98 132 90" stroke="#2b2d4a" strokeWidth="4" fill="none" strokeLinecap="round" />
      ) : (
        <g className="eyes">
          <circle cx="78" cy="90" r="10" fill="#2b2d4a" />
          <circle cx="122" cy="90" r="10" fill="#2b2d4a" />
          <circle cx="81.5" cy="86" r="3.5" fill="#fff" />
          <circle cx="125.5" cy="86" r="3.5" fill="#fff" />
          <circle cx="75" cy="94" r="1.6" fill="#fff" opacity="0.7" />
          <circle cx="119" cy="94" r="1.6" fill="#fff" opacity="0.7" />
        </g>
      )}
      <circle cx="60" cy="110" r="8" fill="#ff7a8a" opacity="0.45" />
      <circle cx="140" cy="110" r="8" fill="#ff7a8a" opacity="0.45" />
      <ellipse cx="100" cy="106" rx="7" ry="5" fill="#2b2d4a" />
      <ellipse cx="98" cy="104.5" rx="2.5" ry="1.5" fill="#fff" opacity="0.6" />
      <path
        d={mouths[mood]}
        stroke="#2b2d4a"
        strokeWidth="4"
        fill={mood === 'happy' ? '#2b2d4a' : 'none'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  )
}

export default function Pet({ kind = 'fox', worn = [], mood = 'okay' }) {
  return (
    <svg className={`pet ${mood}`} viewBox="0 0 200 220">
      <defs>
        <radialGradient id="fur" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffc48f" />
          <stop offset="0.6" stopColor="#ff9a52" />
          <stop offset="1" stopColor="#e2702a" />
        </radialGradient>
        <radialGradient id="cream" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="1" stopColor="#f1d9bb" />
        </radialGradient>
        <radialGradient id="paw" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8f6754" />
          <stop offset="1" stopColor="#4a2f24" />
        </radialGradient>
        <linearGradient id="red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7676" />
          <stop offset="1" stopColor="#d1343a" />
        </linearGradient>
        <linearGradient id="blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#79bcff" />
          <stop offset="1" stopColor="#2f7fd8" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe68a" />
          <stop offset="1" stopColor="#efa21f" />
        </linearGradient>
        <linearGradient id="pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb3cf" />
          <stop offset="1" stopColor="#ec5a90" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#555a80" />
          <stop offset="1" stopColor="#1d2036" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5a32" />
          <stop offset="0.4" stopColor="#dca56b" />
          <stop offset="1" stopColor="#a8723f" />
        </linearGradient>
        <linearGradient id="bat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3d3a2" />
          <stop offset="1" stopColor="#c9915a" />
        </linearGradient>
        <radialGradient id="scale" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#a6f290" />
          <stop offset="0.6" stopColor="#57c75c" />
          <stop offset="1" stopColor="#2f8f3e" />
        </radialGradient>
        <radialGradient id="belly" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff8d2" />
          <stop offset="1" stopColor="#f3d26e" />
        </radialGradient>
        <radialGradient id="claw" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#4fae55" />
          <stop offset="1" stopColor="#1f6a2c" />
        </radialGradient>
        <linearGradient id="wing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c6abff" />
          <stop offset="1" stopColor="#7d5fe0" />
        </linearGradient>
        <linearGradient id="horn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#e2cba0" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="210" rx="52" ry="7" fill="#000" opacity="0.15" />
      {worn.map((id) => behind[id] && <g key={id}>{behind[id]}</g>)}
      {bodies[kind]}
      <Face mood={mood} />
      {worn.map((id) => front[id] && <g key={id}>{front[id]}</g>)}
    </svg>
  )
}
