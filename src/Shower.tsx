import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { makeGrime } from './Pet'

const reach = 34

export default function Shower({ t, kind, count, grime, setGrime, onDone }) {
  const area = useRef(null)
  const [head, setHead] = useState(null)
  const clean = grime.length > 0 && grime.every((s) => s.dirt === 0)

  useEffect(() => {
    setGrime(makeGrime(kind, count))
  }, [kind, count])

  useEffect(() => {
    if (!head) return
    const timer = setInterval(() => {
      const box = area.current.getBoundingClientRect()
      const pet = area.current.parentElement.querySelector('.model').getBoundingClientRect()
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

  function aim(e) {
    const box = area.current.getBoundingClientRect()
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
