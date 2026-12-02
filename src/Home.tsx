import { useState, type PointerEvent } from 'react'
import Glyph from './Glyph'
import Pet, { Grave, Poop, type GrimeSpot, type Mood } from './Pet'
import Shower from './Shower'
import {
  foods,
  lovesYou,
  needs,
  poopSpots,
  type Food,
  type ItemId,
  type Kind,
  type Need,
  type PetState,
  type Stage,
} from './data'
import type { Strings } from './strings'

export type Act = 'play' | 'sleep' | 'wash'

const looks: Record<Need, 'feed' | 'play' | 'energy' | 'clean'> = {
  hunger: 'feed',
  fun: 'play',
  energy: 'energy',
  clean: 'clean',
}

export default function Home({
  t,
  kind,
  name,
  stage,
  pet,
  age,
  stars,
  worn,
  say,
  hearts,
  washing,
  onAct,
  onEat,
  onPet,
  onWashed,
  onScoop,
  onCloset,
  onRestart,
}: {
  t: Strings
  kind: Kind
  name: string
  stage: Stage
  pet: PetState
  age: string
  stars: number
  worn: ItemId[]
  say: string
  hearts: number
  washing: boolean
  onAct: (act: Act) => void
  onEat: (food: Food['id']) => void
  onPet: () => void
  onWashed: (done: boolean) => void
  onScoop: (spot: number) => void
  onCloset: () => void
  onRestart: () => void
}) {
  const low = needs.find((n) => pet[n] < 25)
  const mood: Mood = pet.dead ? 'dead' : pet.asleep ? 'sleep' : say ? 'happy' : low ? 'sad' : 'okay'
  const want = pet.hungrySince ? t.starving : low && !pet.asleep ? t.wants[low] : ''
  const bubble = pet.dead || washing ? '' : say || want
  const dirt = Math.min(9, 3 + Math.round((100 - pet.clean) / 20) + pet.poops)
  const [grime, setGrime] = useState<GrimeSpot[]>([])
  const [menu, setMenu] = useState(false)
  const smitten = kind === 'sahur' && !pet.dead && !pet.asleep && lovesYou(kind, pet)

  function tilt(e: PointerEvent<HTMLElement>) {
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
          style={{ '--grow': stage.size }}
          onClick={onPet}
          disabled={pet.dead || pet.asleep || washing}
          aria-label={name}
        >
          <Pet kind={kind} worn={worn} mood={mood} smitten={smitten} grime={washing ? grime : []} />
        </button>
        {hearts > 0 && (
          <div className="hearts" key={hearts}>
            <Glyph name="heart" />
            <Glyph name="heart" />
            <Glyph name="heart" />
          </div>
        )}
        {poopSpots(pet).map((spot) => (
          <button
            key={spot}
            className="poop-spot"
            style={{ left: `${[10, 76, 22][spot]}%` }}
            onClick={() => onScoop(spot)}
            disabled={pet.dead}
            aria-label={t.scoop}
          >
            <Poop />
          </button>
        ))}
        {pet.asleep && <span className="zzz">Z z z</span>}
        {bubble && <p className="bubble">{bubble}</p>}
        <span className="pill stars">
          <Glyph name="star" size={16} /> {stars}
        </span>
        <button className="pill round closet-btn" onClick={onCloset} aria-label={t.closet}>
          <Glyph name="bag" size={22} />
        </button>
        {washing && <Shower t={t} kind={kind} count={dirt} grime={grime} setGrime={setGrime} onDone={onWashed} />}
      </section>

      <section className="sheet">
        {pet.dead ? (
          <div className="card gone">
            <h2>{t.died(name)}</h2>
            <p>{t.diedWhy}</p>
            <p>{t.lived(age)}</p>
            <button className="done-btn" onClick={onRestart}>
              {t.again}
            </button>
          </div>
        ) : (
          <>
            <div className="card intro">
              <h2>{name}</h2>
              <small>
                {t.stages[stage.id]} · {age}
              </small>
            </div>
            <div className="card needs">
              {needs.map((n) => {
                return (
                  <div className={`need ${looks[n]}`} key={n}>
                    <Glyph name={looks[n]} size={18} />
                    <small>{t[n]}</small>
                    <div className="bar">
                      <div className={pet[n] < 25 ? 'bar-fill low' : 'bar-fill'} style={{ width: `${pet[n]}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>

            {menu ? (
              <div className="food-menu">
                <div className="actions foods">
                  {foods.map((f) => (
                    <button
                      key={f.id}
                      className={`token feed ${f.cost > stars ? 'pricey' : ''}`}
                      onClick={() => {
                        onEat(f.id)
                        setMenu(false)
                      }}
                      disabled={pet.asleep || washing}
                    >
                      <span className="diamond">
                        <Glyph name={f.glyph} size={30} />
                      </span>
                      {t.foods[f.id]}
                      <small className="price">
                        {f.cost ? (
                          <>
                            <Glyph name="star" size={12} /> {f.cost}
                          </>
                        ) : (
                          t.free
                        )}
                      </small>
                    </button>
                  ))}
                </div>
                <button className="pill menu-back" onClick={() => setMenu(false)}>
                  {t.back}
                </button>
              </div>
            ) : (
            <div className="actions">
              <button className="token feed" onClick={() => setMenu(true)} disabled={pet.asleep || washing}>
                <span className="diamond">
                  <Glyph name="feed" size={30} />
                </span>
                {t.feed}
              </button>
              <button className="token play" onClick={() => onAct('play')} disabled={pet.asleep || washing}>
                <span className="diamond">
                  <Glyph name="play" size={30} />
                </span>
                {t.play}
              </button>
              <button className="token sleep" onClick={() => onAct('sleep')} disabled={washing}>
                <span className="diamond">
                  <Glyph name={pet.asleep ? 'wake' : 'sleep'} size={30} />
                </span>
                {pet.asleep ? t.wake : t.sleep}
              </button>
              <button className="token wash" onClick={() => onAct('wash')} disabled={pet.asleep || washing}>
                <span className="diamond">
                  <Glyph name="clean" size={30} />
                </span>
                {t.wash}
              </button>
            </div>
            )}
          </>
        )}
      </section>
    </div>
  )
}
