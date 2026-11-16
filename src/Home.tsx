import Pet from './Pet'
import { needs } from './data'

export default function Home({ t, kind, pet, age, stars, worn, say, onAct, onCloset, onRestart }) {
  const low = needs.find((n) => pet[n.id] < 25)
  const mood = pet.dead ? 'dead' : pet.asleep ? 'sleep' : say ? 'happy' : low ? 'sad' : 'okay'
  function tilt(e) {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--turn', `${((e.clientX - box.left) / box.width - 0.5) * 30}deg`)
  }

  const want = pet.hungrySince ? t.starving : low && !pet.asleep ? t.wants[low.id] : ''
  const bubble = pet.dead ? '' : say || want

  return (
    <>
      <section className={pet.asleep ? 'house night' : 'house'} onPointerMove={tilt}>
        <div className="window" />
        <div className="floor" />
        <div className="rug" />
        {pet.dead && <span className="grave">🪦</span>}
        <div className={pet.dead ? 'model ghost' : 'model'}>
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
        {pet.dead ? (
          <div className="card gone">
            <h2>{t.died(t.names[kind])}</h2>
            <p>{t.diedWhy}</p>
            <p>{t.lived(age)}</p>
            <button className="done-btn" onClick={onRestart}>
              {t.again}
            </button>
          </div>
        ) : (
          <>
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
          </>
        )}
      </section>
    </>
  )
}
