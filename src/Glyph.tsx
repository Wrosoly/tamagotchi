import type { ReactNode } from 'react'

const rays = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4
  const p = (r: number, da: number) => `${24 + Math.cos(a + da) * r} ${24 + Math.sin(a + da) * r}`
  return `M${p(14, -0.2)} L${p(23, 0)} L${p(14, 0.2)} Z`
}).join(' ')

const paths = {
  feed: (
    <>
      <path d="M24 14 L31 10 L40 15 L42 26 L36 38 L28 43 L24 40 L20 43 L12 38 L6 26 L8 15 L17 10 Z M13 19 L11 26 L15 24 Z" />
      <path d="M24 12 L27 3 L35 1 L31 9 Z" />
    </>
  ),
  play: (
    <path d="M24 5 A19 19 0 1 0 24.01 5 Z M7 21 Q24 30 41 19 L42 25 Q24 35 6 27 Z M30 9 L35 12 L32 14 Z" />
  ),
  energy: <path d="M29 2 L9 27 L22 27 L16 46 L39 18 L26 18 L33 2 Z" />,
  clean: <path d="M24 2 L37 21 Q41 30 37 37 L29 45 L19 45 L11 37 Q7 30 11 21 Z M16 29 L20 22 L21 34 Z" />,
  sleep: (
    <>
      <path d="M28 5 A20 20 0 1 0 44 33 A15 15 0 1 1 28 5 Z" />
      <path d="M39 4 L41 10 L47 12 L41 14 L39 20 L37 14 L31 12 L37 10 Z" />
    </>
  ),
  wake: (
    <>
      <circle cx="24" cy="24" r="10" />
      <path d={rays} />
    </>
  ),
  fish: <path d="M3 24 Q15 9 31 15 L44 6 L40 24 L44 42 L31 33 Q15 39 3 24 Z M12 20 L16 20 L16 24 L12 24 Z M21 17 Q25 24 21 31 L19 30 Q22 24 19 18 Z" />,
  cake: (
    <>
      <path d="M5 24 L41 14 L43 20 L43 43 L5 43 Z M5 30 L43 24 L43 28 L5 34 Z" />
      <path d="M30 4 A5 5 0 1 0 30.01 4 Z" />
    </>
  ),
  star: <path d="M24 2 L30 17 L46 18 L33 28 L38 45 L24 35 L10 45 L15 28 L2 18 L18 17 Z" />,
  heart: <path d="M24 43 L5 24 L5 14 L13 6 L20 6 L24 11 L28 6 L35 6 L43 14 L43 24 Z M12 15 L12 21 L16 14 Z" />,
  home: <path d="M24 3 L45 21 L40 21 L40 45 L29 45 L29 32 L19 32 L19 45 L8 45 L8 21 L3 21 Z" />,
  closet: <path d="M17 4 L24 10 L31 4 L45 13 L39 24 L34 21 L34 45 L14 45 L14 21 L9 24 L3 13 Z" />,
  paw: (
    <>
      <path d="M24 22 L33 30 L36 39 L31 44 L24 41 L17 44 L12 39 L15 30 Z" />
      <path d="M10 14 L15 13 L18 21 L13 25 L8 21 Z M38 14 L33 13 L30 21 L35 25 L40 21 Z M18 4 L23 4 L24 14 L19 17 L15 11 Z M30 4 L25 4 L24 14 L29 17 L33 11 Z" />
    </>
  ),
  age: (
    <>
      <path d="M7 27 L41 27 L41 45 L7 45 Z M7 33 Q15 38 24 33 Q33 38 41 33 L41 36 Q33 41 24 36 Q15 41 7 36 Z" />
      <path d="M22 14 L26 14 L26 24 L22 24 Z M24 3 L29 10 L24 13 L19 10 Z" />
    </>
  ),
  bag: (
    <path d="M17 10 Q17 3 24 3 Q31 3 31 10 L38 12 L42 22 L42 45 L6 45 L6 22 L10 12 Z M20 10 L28 10 Q28 7 24 7 Q20 7 20 10 Z M15 28 L33 28 L33 36 L15 36 Z" />
  ),
} satisfies Record<string, ReactNode>

export type GlyphName = keyof typeof paths

export default function Glyph({ name, size = 24 }: { name: GlyphName; size?: number }) {
  return (
    <svg className="glyph" viewBox="0 0 48 48" width={size} height={size} fill="currentColor" fillRule="evenodd" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
