export default function Pet({ mood, color }) {
  const mouth = {
    happy: 'M80 112 Q100 132 120 112',
    okay: 'M84 118 L116 118',
    sad: 'M82 124 Q100 106 118 124',
  }[mood]

  return (
    <svg className={`pet pet-${mood}`} viewBox="0 0 200 200" width="180" height="180">
      <ellipse cx="100" cy="184" rx="56" ry="8" fill="#000" opacity="0.08" />
      <path d="M100 42 C96 26 84 18 72 20 C76 34 88 42 100 42" fill="#7cc48a" />
      <path d="M100 42 C106 24 120 16 134 20 C128 36 114 42 100 42" fill="#93d6a0" />
      <ellipse cx="100" cy="112" rx="70" ry="68" fill={color} />
      <ellipse cx="100" cy="130" rx="42" ry="34" fill="#fff" opacity="0.35" />
      <circle cx="76" cy="96" r="9" fill="#3b2f4a" />
      <circle cx="124" cy="96" r="9" fill="#3b2f4a" />
      <circle cx="79" cy="93" r="3" fill="#fff" />
      <circle cx="127" cy="93" r="3" fill="#fff" />
      <circle cx="60" cy="116" r="9" fill="#ff8fa3" opacity="0.6" />
      <circle cx="140" cy="116" r="9" fill="#ff8fa3" opacity="0.6" />
      <path d={mouth} stroke="#3b2f4a" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
