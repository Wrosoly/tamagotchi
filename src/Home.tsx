import Pet from './Pet'
import { needs } from './data'

export default function Home({ t, kind, pet, stars, worn, say, onAct, onCloset }) {
  const low = needs.find((n) => pet[n.id] < 25)
  const mood = pet.asleep ? 'sleep' : say ? 'happy' : low ? 'sad' : 'okay'
  function tilt(e) {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--turn', `${((e.clientX - box.left) / box.width - 0.5) * 30}deg`)
  }

  const bubble = say || (low && !pet.asleep ? t.wants[low.id] : '')

  return (
    <>
      <section className={pet.asleep ? 'house night' : 'house'} onPointerMove={tilt}>
        <div className="window" />
        <div className="floor" />
        <div className="rug" />
        <div className="model">
          <Pet kind={kind} worn={worn} mood={mood} />
        </div>
        {Array.from({ length: pet.poops }, (_, i) => (
          <span key={i} className="poop" style={{ left: `${[12, 76, 24][i]}%` }}>
            💩
          </span>
        ))}
        {pet.asleep && <span className="zzz">💤</span>}
        {bubble && <p className="bubble">{bubble}</p>}
        <span className="stars">⭐ {stars}</span>
        <button className="round closet-btn" onClick={onCloset} aria-label="Open closet">
          🎒
        </button>
      </section>

      <section className="sheet">
        <div className="card needs">
          {needs.map((n) => (
            <div className="need" key={n.id}>
              <span>{n.icon}</span>
              <small>{t[n.id]}</small>
              <div className="bar">
                <div className={pet[n.id] < 25 ? 'bar-fill low' : 'bar-fill'} style={{ width: `${pet[n.id]}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="actions">
          <button className="feed" onClick={() => onAct('feed')} disabled={pet.asleep}>
            <span>🍎</span>
            {t.feed}
          </button>
          <button className="play" onClick={() => onAct('play')} disabled={pet.asleep}>
            <span>🎾</span>
            {t.play}
          </button>
          <button className="sleep" onClick={() => onAct('sleep')}>
            <span>{pet.asleep ? '☀️' : '🌙'}</span>
            {pet.asleep ? t.wake : t.sleep}
          </button>
          <button className="wash" onClick={() => onAct('wash')} disabled={pet.asleep}>
            <span>🛁</span>
            {t.wash}
          </button>
        </div>
      </section>
    </>
  )
}
