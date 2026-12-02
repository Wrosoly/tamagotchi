import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { X } from 'lucide-react'
import { makeGrime, type GrimeSpot } from './Pet'
import type { Kind } from './data'
import type { Strings } from './strings'

const reach = 34

export default function Shower({
  t,
  kind,
  count,
  grime,
  setGrime,
  onDone,
}: {
  t: Strings
  kind: Kind
  count: number
  grime: GrimeSpot[]
  setGrime: (update: GrimeSpot[] | ((list: GrimeSpot[]) => GrimeSpot[])) => void
  onDone: (done: boolean) => void
}) {
  const area = useRef<HTMLDivElement>(null)
  const [head, setHead] = useState<{ x: number; y: number } | null>(null)
  const clean = grime.length > 0 && grime.every((s) => s.dirt === 0)

  useEffect(() => {
    setGrime(makeGrime(kind, count))
  }, [kind, count])

  useEffect(() => {
    if (!head) return
    const timer = setInterval(() => {
      const shower = area.current
      const model = shower?.parentElement?.querySelector('.model')
      if (!shower || !model) return
      const box = shower.getBoundingClientRect()
      const pet = model.getBoundingClientRect()
      const scale = 200 / pet.width
      const x = (head.x + box.left - pet.left) * scale
      const y = (head.y + box.top - pet.top) * scale
      setGrime((list) =>
        list.map((s) =>
          Math.abs(s.x - x) < reach * scale + s.r / 2 && s.y > y ? { ...s, dirt: Math.max(0, s.dirt - 0.1) } : s,
        ),
      )
    }, 60)
    return () => clearInterval(timer)
  }, [head])

  useEffect(() => {
    if (!clean) return
    const timer = setTimeout(() => onDone(true), 700)
    return () => clearTimeout(timer)
  }, [clean])

  function aim(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    setHead({ x: e.clientX - box.left, y: e.clientY - box.top })
  }

  return (
    <div className="shower" ref={area} onPointerMove={aim} onPointerDown={aim} onPointerLeave={() => setHead(null)}>
      {head && (
        <>
          <span className="water" style={{ left: head.x, top: head.y + 12, width: reach * 2 }} />
          <span className="shower-head" style={{ left: head.x, top: head.y }} />
        </>
      )}
      <p className="shower-hint">{clean ? t.washed : t.showerHint}</p>
      <button className="pill round shower-close" onClick={() => onDone(false)} aria-label={t.quit}>
        <X size={22} />
      </button>
    </div>
  )
}
