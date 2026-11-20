import { Apple, Backpack, Bath, Gamepad2, Heart, Moon, Sparkles, Star, Sun, Zap } from 'lucide-react'
import Pet, { Grave, Poop } from './Pet'
import { lovesYou, needs } from './data'

const icons = { hunger: Apple, fun: Gamepad2, energy: Zap, clean: Sparkles }

export default function Home({ t, kind, pet, age, stars, worn, say, hearts, onAct, onPet, onCloset, onRestart }) {
  const low = needs.find((n) => pet[n] < 25)
  const mood = pet.dead ? 'dead' : pet.asleep ? 'sleep' : say ? 'happy' : low ? 'sad' : 'okay'
  const want = pet.hungrySince ? t.starving : low && !pet.asleep ? t.wants[low] : ''
  const bubble = pet.dead ? '' : say || want
  const smitten = kind === 'sahur' && !pet.dead && !pet.asleep && lovesYou(kind, pet)

  function tilt(e) {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--turn', `${((e.clientX - box.left) / box.width - 0.5) * 30}deg`)
  }

  return (
    <div className="home">
      <section className={pet.asleep ? 'stage-bg house night' : 'stage-bg house'} onPointerMove={tilt}>
        <div className="floor" />
        <div className="stage" />
        {pet.dead && <Grave />}
        <button
          className={pet.dead ? 'model ghost' : 'model'}
          onClick={onPet}
          disabled={pet.dead || pet.asleep}
          aria-label={t.names[kind]}
        >
          <Pet kind={kind} worn={worn} mood={mood} smitten={smitten} />
        </button>
        {hearts > 0 && (
          <div className="hearts" key={hearts}>
            <Heart />
            <Heart />
            <Heart />
          </div>
        )}
        {Array.from({ length: pet.poops }, (_, i) => (
          <span key={i} className="poop-spot" style={{ left: `${[10, 76, 22][i]}%` }}>
            <Poop />
          </span>
        ))}
        {pet.asleep && <span className="zzz">Z z z</span>}
        {bubble && <p className="bubble">{bubble}</p>}
        <span className="pill stars">
          <Star size={16} /> {stars}
        </span>
        <button className="pill round closet-btn" onClick={onCloset} aria-label={t.closet}>
          <Backpack size={22} />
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
            <div className="card intro">
              <h2>{t.names[kind]}</h2>
              <small>
                {t.age} {age}
              </small>
            </div>
            <div className="card needs">
              {needs.map((n) => {
                const Icon = icons[n]
                return (
                  <div className="need" key={n}>
                    <Icon size={18} />
                    <small>{t[n]}</small>
                    <div className="bar">
                      <div className={pet[n] < 25 ? 'bar-fill low' : 'bar-fill'} style={{ width: `${pet[n]}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="actions">
              <button className="feed" onClick={() => onAct('feed')} disabled={pet.asleep}>
                <Apple size={28} />
                {t.feed}
              </button>
              <button className="play" onClick={() => onAct('play')} disabled={pet.asleep}>
                <Gamepad2 size={28} />
                {t.play}
              </button>
              <button className="sleep" onClick={() => onAct('sleep')}>
                {pet.asleep ? <Sun size={28} /> : <Moon size={28} />}
                {pet.asleep ? t.wake : t.sleep}
              </button>
              <button className="wash" onClick={() => onAct('wash')} disabled={pet.asleep}>
                <Bath size={28} />
                {t.wash}
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
