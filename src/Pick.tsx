import { Languages } from 'lucide-react'
import Pet from './Pet'
import { kinds } from './data'

export default function Pick({ t, onPick, onLang }) {
  return (
    <div className="pick">
      <h1>{t.choose}</h1>
      <div className="choices">
        {kinds.map((k) => (
          <button key={k.id} className="choice" style={{ '--accent': k.accent }} onClick={() => onPick(k.id)}>
            <span className="stage-bg choice-pet">
              <Pet kind={k.id} mood="happy" />
            </span>
            <span className="choice-text">
              <strong>{t.names[k.id]}</strong>
              <small>{t.about[k.id]}</small>
            </span>
          </button>
        ))}
      </div>
      <button className="pill" onClick={onLang}>
        <Languages size={16} /> {t.otherLang}
      </button>
    </div>
  )
}
