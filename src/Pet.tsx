export default function Pet({
  worn = [],
  walking,
  face,
  happy,
}: {
  worn?: { id: string; emoji: string; x: number; y: number; size: number }[]
  walking?: boolean
  face?: boolean
  happy?: boolean
}) {
  return (
    <svg className={walking ? 'pet walking' : 'pet'} viewBox={face ? '30 14 140 140' : '0 0 200 220'}>
      <path d="M134 172 C176 172 192 130 174 104 C170 134 152 150 130 150 Z" fill="#ff9f5a" />
      <path d="M174 104 C186 116 188 132 180 144 C170 132 168 118 174 104 Z" fill="#fff4e8" />
      <rect className="leg left" x="78" y="180" width="18" height="28" rx="9" fill="#6b4a3a" />
      <rect className="leg right" x="104" y="180" width="18" height="28" rx="9" fill="#6b4a3a" />
      <ellipse cx="100" cy="160" rx="42" ry="36" fill="#ff9f5a" />
      <ellipse cx="100" cy="166" rx="26" ry="24" fill="#fff4e8" />
      <path d="M50 74 L58 22 L94 50 Z" fill="#ff9f5a" />
      <path d="M150 74 L142 22 L106 50 Z" fill="#ff9f5a" />
      <path d="M61 60 L64 36 L82 50 Z" fill="#ff7a8a" />
      <path d="M139 60 L136 36 L118 50 Z" fill="#ff7a8a" />
      <ellipse cx="100" cy="92" rx="58" ry="50" fill="#ff9f5a" />
      <ellipse cx="78" cy="112" rx="26" ry="20" fill="#fff4e8" />
      <ellipse cx="122" cy="112" rx="26" ry="20" fill="#fff4e8" />
      <g className="eyes">
        <circle cx="78" cy="90" r="9" fill="#2b2d4a" />
        <circle cx="122" cy="90" r="9" fill="#2b2d4a" />
        <circle cx="81" cy="87" r="3" fill="#fff" />
        <circle cx="125" cy="87" r="3" fill="#fff" />
      </g>
      <circle cx="60" cy="108" r="7" fill="#ff7a8a" opacity="0.5" />
      <circle cx="140" cy="108" r="7" fill="#ff7a8a" opacity="0.5" />
      <ellipse cx="100" cy="106" rx="7" ry="5" fill="#2b2d4a" />
      <path
        d={happy ? 'M88 116 Q100 134 112 116 Z' : 'M90 117 Q100 125 110 117'}
        stroke="#2b2d4a"
        strokeWidth="4"
        fill={happy ? '#2b2d4a' : 'none'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {worn.map((item) => (
        <text key={item.id} x={item.x} y={item.y} fontSize={item.size} textAnchor="middle" dominantBaseline="central">
          {item.emoji}
        </text>
      ))}
    </svg>
  )
}
