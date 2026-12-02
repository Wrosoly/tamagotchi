import { useState } from 'react'
import { Languages, Pencil, RefreshCw } from 'lucide-react'
import Pet from './Pet'
import Glyph from './Glyph'
import { namesItself, type ItemId, type Kind, type Stage } from './data'
import type { GlyphName } from './Glyph'
import type { Strings } from './strings'

export default function Me({
  t,
  kind,
  name,
  stage,
  dead,
  stats,
  worn,
  onLang,
  onChange,
  onRename,
}: {
  t: Strings
  kind: Kind
  name: string
  stage: Stage
  dead: boolean
  stats: [GlyphName, string | number, string][]
  worn: ItemId[]
  onLang: () => void
  onChange: () => void
  onRename: (name: string) => void
}) {
  const [editing, setEditing] = useState(false)

  return (
    <div className="me">
      <section className="stage-bg profile">
        <div className="profile-pet">
          <Pet kind={kind} worn={worn} mood={dead ? 'dead' : 'happy'} />
        </div>
        {editing ? (
          <form
            className="rename"
            onSubmit={(e) => {
              e.preventDefault()
              onRename(String(new FormData(e.currentTarget).get('name') ?? '').trim())
              setEditing(false)
            }}
          >
            <input
              className="name-input"
              name="name"
              defaultValue={name}
              maxLength={16}
              autoFocus
              onFocus={(e) => e.target.select()}
              aria-label={t.rename}
            />
            <button className="pill" type="submit">
              {t.done}
            </button>
          </form>
        ) : (
          <h2>{name}</h2>
        )}
        <small className="stage-tag">{t.stages[stage.id]}</small>
        {namesItself(kind) && <small className="only-name">{t.onlyName}</small>}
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
        {!namesItself(kind) && !dead && !editing && (
          <button className="pill" onClick={() => setEditing(true)}>
            <Pencil size={16} /> {t.rename}
          </button>
        )}
        <button className="pill" onClick={onChange}>
          <RefreshCw size={16} /> {t.change}
        </button>
      </div>
    </div>
  )
}
