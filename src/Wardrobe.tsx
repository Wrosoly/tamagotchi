import { useState } from 'react'
import { Check, Lock, X } from 'lucide-react'
import Glyph from './Glyph'
import Pet, { Gear } from './Pet'
import { items, slots, type Item, type ItemId, type Kind } from './data'
import type { Strings } from './strings'

export default function Wardrobe({
  t,
  kind,
  worn,
  stars,
  onDone,
}: {
  t: Strings
  kind: Kind
  worn: ItemId[]
  stars: number
  onDone: (picked: ItemId[]) => void
}) {
  const [picked, setPicked] = useState(worn)
  const [slot, setSlot] = useState<(typeof slots)[number]>('all')
  const [tip, setTip] = useState('')

  function pick(item: Item) {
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
      <section className="stage-bg room">
        <button className="pill round close" onClick={() => onDone(worn)} aria-label="Close">
          <X size={22} />
        </button>
        <h2>{t.closet}</h2>
        <span className="pill stars">
          <Glyph name="star" size={16} /> {stars}
        </span>
        <div className="floor" />
        <div className="stage" />
        <div className="model">
          <Pet kind={kind} worn={picked} mood="happy" />
        </div>
      </section>

      <div className="wardrobe-side">
        <nav className="slots">
          {slots.map((s) => (
            <button key={s} className={s === slot ? 'active' : ''} onClick={() => setSlot(s)}>
              {t.slotNames[s]}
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
                  {on && (
                    <span className="badge">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  )}
                  <Gear id={item.id} />
                  <small>
                    {locked ? (
                      <>
                        <Lock size={12} /> <Glyph name="star" size={12} /> {item.cost}
                      </>
                    ) : (
                      t[item.id]
                    )}
                  </small>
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
    </div>
  )
}
