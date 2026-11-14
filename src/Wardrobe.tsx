import { useState } from 'react'
import Pet from './Pet'
import { items, slots } from './data'

export default function Wardrobe({ t, kind, worn, stars, onDone }) {
  const [picked, setPicked] = useState(worn)
  const [slot, setSlot] = useState('all')
  const [tip, setTip] = useState('')

  function pick(item) {
    if (item.cost > stars) {
      setTip(t.unlock(item.cost))
      return
    }
    setTip('')
    if (picked.includes(item.id)) {
      setPicked(picked.filter((id) => id !== item.id))
    } else {
      const sameSlot = items.filter((i) => i.slot === item.slot).map((i) => i.id)
      setPicked([...picked.filter((id) => !sameSlot.includes(id)), item.id])
    }
  }

  return (
    <div className="wardrobe">
      <section className="room">
        <button className="round close" onClick={() => onDone(worn)} aria-label="Close">
          ✕
        </button>
        <h2>{t.closet}</h2>
        <span className="stars">⭐ {stars}</span>
        <div className="window" />
        <div className="floor" />
        <div className="rug" />
        <div className="model">
          <Pet kind={kind} worn={picked} mood="happy" />
        </div>
      </section>

      <nav className="slots">
        {slots.map((s) => (
          <button key={s.id} className={s.id === slot ? 'active' : ''} onClick={() => setSlot(s.id)} aria-label={s.id}>
            {s.icon}
          </button>
        ))}
      </nav>

      <div className="items">
        {items
          .filter((i) => slot === 'all' || i.slot === slot)
          .map((item) => {
            const locked = item.cost > stars
            const on = picked.includes(item.id)
            return (
              <button
                key={item.id}
                className={`item${on ? ' on' : ''}${locked ? ' locked' : ''}`}
                onClick={() => pick(item)}
              >
                <span className="item-emoji">{item.emoji}</span>
                <small>{locked ? `🔒 ⭐ ${item.cost}` : t[item.id]}</small>
              </button>
            )
          })}
      </div>

      <div className="wardrobe-foot">
        {tip && <p className="tip">{tip}</p>}
        <button className="done-btn" onClick={() => onDone(picked)}>
          {t.done}
        </button>
      </div>
    </div>
  )
}
