import Pet from './Pet'
import { kinds } from './data'

export default function Pick({ t, onPick, onLang }) {
  return (
    <div className="pick">
      <h1>{t.choose}</h1>
      {kinds.map((k) => (
        <button key={k.id} className="card choice" onClick={() => onPick(k.id)}>
          <span className="choice-pet">
            <Pet kind={k.id} mood="happy" />
          </span>
          <span className="choice-text">
            <strong>{t.names[k.id]}</strong>
            <small>{t.about[k.id]}</small>
          </span>
        </button>
      ))}
      <button className="lang" onClick={onLang}>
        🌐 {t.otherLang}
      </button>
    </div>
  )
}
