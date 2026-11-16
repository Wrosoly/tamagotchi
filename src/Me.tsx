import Pet from './Pet'

export default function Me({ t, kind, dead, stats, worn, onLang, onChange }) {
  return (
    <div className="me">
      <section className="profile">
        <div className="profile-pet">
          <Pet kind={kind} worn={worn} mood={dead ? 'dead' : 'happy'} />
        </div>
        <h2>{t.names[kind]}</h2>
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

      <button className="lang change" onClick={onChange}>
        🔄 {t.change}
      </button>
    </div>
  )
}
