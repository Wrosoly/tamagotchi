import Pet from './Pet'

const scenery = ['🏠', '🌳', '🚏', '🌷', '🏡', '🌲', '🌳', '🌻', '🏘️', '🌳']

export default function Today({ t, goals, stars, worn, say, onToggle, onCloset }) {
  const left = goals.filter((g) => !g.done).length
  const progress = goals.length ? (goals.length - left) / goals.length : 0
  const arrived = goals.length > 0 && left === 0

  return (
    <>
      <section className={arrived ? 'scene arrived' : 'scene'}>
        <div className="cloud c1" />
        <div className="cloud c2" />
        <div className="scenery">
          {[...scenery, ...scenery].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
        {arrived && <span className="school">🏫</span>}
        <div className="road" />
        <div className="walker">
          <Pet worn={worn} walking={!arrived} happy={arrived} />
        </div>
        {say && <p className="bubble">{say}</p>}
        <span className="stars">⭐ {stars}</span>
        <button className="round closet-btn" onClick={onCloset} aria-label="Open closet">
          🎒
        </button>
      </section>

      <section className="sheet">
        <div className="card">
          <div className="journey-top">
            <h2>{t.walking}</h2>
            <span>{arrived ? t.arrived : t.toGo(left)}</span>
          </div>
          <div className="track">
            <span>🏠</span>
            <div className="line">
              <div className="line-fill" style={{ width: `${progress * 100}%` }} />
              <div className="avatar" style={{ left: `${progress * 100}%` }}>
                <Pet face worn={worn} />
              </div>
            </div>
            <span>🏫</span>
          </div>
        </div>

        <h3>{left ? t.left(left) : t.allDone}</h3>
        <ul className="goals">
          {goals.map((g) => (
            <li key={g.id}>
              <button className={g.done ? 'goal done' : 'goal'} onClick={() => onToggle(g.id)}>
                <span className="goal-icon" style={{ background: g.tint }}>
                  {g.icon}
                </span>
                <span className="goal-text">
                  <strong>{g.key ? t[g.key] : g.name}</strong>
                  <small>{t[g.time]}</small>
                </span>
                <span className="tick">{g.done && '✓'}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
