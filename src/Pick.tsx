import { useState } from 'react'
import { Languages } from 'lucide-react'
import Pet from './Pet'
import { kinds, namesItself, type Kind } from './data'
import type { Strings } from './strings'

export default function Pick({
  t,
  onPick,
  onLang,
}: {
  t: Strings
  onPick: (kind: Kind, name?: string) => void
  onLang: () => void
}) {
  const [naming, setNaming] = useState<Kind | null>(null)

  if (naming) {
    return (
      <form
        className="pick name-form"
        onSubmit={(e) => {
          e.preventDefault()
          onPick(naming, String(new FormData(e.currentTarget).get('name') ?? '').trim())
        }}
      >
        <h1>{t.namePrompt}</h1>
        <span className="stage-bg choice-pet" style={{ '--accent': kinds.find((k) => k.id === naming)?.accent }}>
          <Pet kind={naming} mood="happy" />
        </span>
        <input
          className="name-input"
          name="name"
          defaultValue={t.names[naming]}
          maxLength={16}
          autoFocus
          onFocus={(e) => e.target.select()}
          aria-label={t.namePrompt}
        />
        <button className="done-btn" type="submit">
          {t.start}
        </button>
        <button className="pill" type="button" onClick={() => setNaming(null)}>
          {t.back}
        </button>
      </form>
    )
  }

  return (
    <div className="pick">
      <h1>{t.choose}</h1>
      <div className="choices">
        {kinds.map((k) => (
          <button
            key={k.id}
            className="choice"
            style={{ '--accent': k.accent }}
            onClick={() => (namesItself(k.id) ? onPick(k.id) : setNaming(k.id))}
          >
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
