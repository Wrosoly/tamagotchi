import { useState } from 'react'
import Pet from './Pet'

export default function Me({ t, stats, goals, worn, onLang, onAdd, onRemove }) {
  const [name, setName] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!name.trim()) return
    onAdd(name.trim())
    setName('')
  }

  return (
    <div className="me">
      <section className="profile">
        <div className="profile-pet">
          <Pet worn={worn} happy />
        </div>
        <h2>{t.pet}</h2>
        <button className="lang" onClick={onLang}>
          🌐 {t.otherLang}
        </button>
      </section>

      <div className="stats">
        {stats.map(([icon, value, label]) => (
          <div className="card stat" key={label}>
            <span>{icon}</span>
            <strong>{value}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>

      <h3>{t.myGoals}</h3>
      <ul className="goals">
        {goals.map((g) => (
          <li key={g.id} className="goal">
            <span className="goal-icon" style={{ background: g.tint }}>
              {g.icon}
            </span>
            <span className="goal-text">
              <strong>{g.key ? t[g.key] : g.name}</strong>
              <small>{t[g.time]}</small>
            </span>
            <button className="remove" onClick={() => onRemove(g.id)} aria-label={t.remove}>
              ✕
            </button>
          </li>
        ))}
      </ul>

      <form className="add" onSubmit={submit}>
        <input id="new-goal" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.newGoal} />
        <button>{t.add}</button>
      </form>
    </div>
  )
}
