import Pet from './Pet'
import { needs } from './data'

export default function Home({ t, pet, stars, worn, say, onAct, onCloset }) {
  const low = needs.find((n) => pet[n.id] < 25)
  const mood = pet.asleep ? 'sleep' : say ? 'happy' : low ? 'sad' : 'okay'
  const bubble = say || (low && !pet.asleep ? t.wants[low.id] : '')

  return (
    <>
      <section className={pet.asleep ? 'house night' : 'house'}>
        <div className="window" />
        <div className="rug" />
        <div className="model">
          <Pet worn={worn} mood={mood} />
        </div>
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
          <button onClick={() => onAct('feed')} disabled={pet.asleep}>
            <span>🍎</span>
            {t.feed}
          </button>
          <button onClick={() => onAct('play')} disabled={pet.asleep}>
            <span>🎾</span>
            {t.play}
          </button>
          <button onClick={() => onAct('sleep')}>
            <span>{pet.asleep ? '☀️' : '🌙'}</span>
            {pet.asleep ? t.wake : t.sleep}
          </button>
          <button onClick={() => onAct('wash')} disabled={pet.asleep}>
            <span>🛁</span>
            {t.wash}
          </button>
        </div>
      </section>
    </>
  )
}
