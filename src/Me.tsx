import Pet from './Pet'

export default function Me({ t, stats, worn, onLang }) {
  return (
    <div className="me">
      <section className="profile">
        <div className="profile-pet">
          <Pet worn={worn} mood="happy" />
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
    </div>
  )
}
