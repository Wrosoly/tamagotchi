import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

const reach = 34

export default function Shower({ t, count, onDone }) {
  const area = useRef(null)
  const [spots, setSpots] = useState([])
  const [head, setHead] = useState(null)
  const clean = spots.length > 0 && spots.every((s) => s.dirt === 0)

  useEffect(() => {
    const box = area.current.getBoundingClientRect()
    const pet = area.current.parentElement.querySelector('.model').getBoundingClientRect()
    setSpots(
      Array.from({ length: count }, (_, id) => ({
        id,
        x: pet.left - box.left + pet.width * (0.3 + Math.random() * 0.4),
        y: pet.top - box.top + pet.height * (0.35 + Math.random() * 0.5),
        dirt: 1,
        turn: Math.round(Math.random() * 60 - 30),
      })),
    )
  }, [count])

  useEffect(() => {
    if (!head) return
    const timer = setInterval(() => {
      setSpots((list) =>
        list.map((s) =>
          Math.abs(s.x - head.x) < reach && s.y > head.y ? { ...s, dirt: Math.max(0, s.dirt - 0.1) } : s,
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
      {spots.map((s) => (
        <span
          key={s.id}
          className={`dirt v${s.id % 3}`}
          style={{ left: s.x, top: s.y, opacity: s.dirt, rotate: `${s.turn}deg` }}
        />
      ))}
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
