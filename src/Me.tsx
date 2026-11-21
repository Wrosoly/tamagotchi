import { Languages, RefreshCw } from 'lucide-react'
import Pet from './Pet'
import Glyph from './Glyph'

export default function Me({ t, kind, dead, stats, worn, onLang, onChange }) {
  return (
    <div className="me">
      <section className="stage-bg profile">
        <div className="profile-pet">
          <Pet kind={kind} worn={worn} mood={dead ? 'dead' : 'happy'} />
        </div>
        <h2>{t.names[kind]}</h2>
      </section>

      <div className="stats">
        {stats.map(([icon, value, label]) => (
          <div className="card stat" key={label}>
            <Glyph name={icon} size={24} />
            <strong>{value}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>

      <div className="row">
        <button className="pill" onClick={onLang}>
          <Languages size={16} /> {t.otherLang}
        </button>
        <button className="pill" onClick={onChange}>
          <RefreshCw size={16} /> {t.change}
        </button>
      </div>
    </div>
  )
}
