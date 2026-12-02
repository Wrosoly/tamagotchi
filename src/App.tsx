import { useEffect, useRef, useState } from 'react'
import Glyph, { type GlyphName } from './Glyph'
import Home, { type Act } from './Home'
import Wardrobe from './Wardrobe'
import Me from './Me'
import Pick from './Pick'
import Blocks from './Blocks'
import {
  foods,
  items,
  kinds,
  live,
  lovesYou,
  namesItself,
  newPet,
  poopSpots,
  stageOf,
  type FoodId,
  type ItemId,
  type Kind,
  type PetState,
  type StageId,
} from './data'
import { strings, type Lang } from './strings'

interface Save {
  kind: Kind | null
  name: string
  pet: PetState
  stars: number
  worn: ItemId[]
  lang: Lang
}

type Tab = 'home' | 'closet' | 'me'

const defaults: Save = {
  kind: null,
  name: '',
  pet: newPet(),
  stars: 0,
  worn: ['glasses'],
  lang: navigator.language.startsWith('zh') ? 'zh' : 'en',
}

const random = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]

function load(): Save {
  try {
    const saved: Save = { ...defaults, ...JSON.parse(localStorage.getItem('sprout-pal-pet') ?? 'null') }
    return { ...saved, pet: live({ ...newPet(), ...saved.pet }, Date.now()) }
  } catch {
    return defaults
  }
}

export default function App() {
  const [data, setData] = useState(load)
  const [tab, setTab] = useState<Tab>('home')
  const [say, setSay] = useState('')
  const [hearts, setHearts] = useState(0)
  const [washing, setWashing] = useState(false)
  const [playing, setPlaying] = useState(false)
  const t = strings[data.lang]
  const accent = kinds.find((k) => k.id === data.kind)?.accent ?? kinds[0].accent
  const { pet } = data
  const name = !data.kind ? '' : namesItself(data.kind) || !data.name ? t.names[data.kind] : data.name
  const stage = stageOf(pet, Date.now())
  const lastStage = useRef(stage.id)

  useEffect(() => {
    const timer = setInterval(() => setData((d) => ({ ...d, pet: live(d.pet, Date.now()) })), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('sprout-pal-pet', JSON.stringify(data))
    } catch {}
    document.documentElement.lang = data.lang === 'zh' ? 'zh-CN' : 'en'
  }, [data])

  useEffect(() => {
    if (lastStage.current === stage.id) return
    lastStage.current = stage.id
    const grew: Partial<Record<StageId, string>> = t.grew
    const line = grew[stage.id]
    if (!pet.dead && line) setSay(line)
  }, [stage.id])

  useEffect(() => {
    if (!say) return
    const timer = setTimeout(() => setSay(''), 2500)
    return () => clearTimeout(timer)
  }, [say])

  function care(changes: Partial<PetState>, helped: boolean, line: string) {
    setData({ ...data, pet: { ...pet, ...changes }, stars: data.stars + (helped ? 1 : 0) })
    setSay(line)
  }

  function act(kind: Act) {
    if (kind === 'sleep') care({ asleep: !pet.asleep }, false, pet.asleep ? t.morning : t.night)
    else if (kind === 'play') {
      if (pet.energy < 15) setSay(t.tired)
      else setPlaying(true)
    } else if (kind === 'wash') setWashing(true)
  }

  function eat(id: FoodId) {
    const food = foods.find((f) => f.id === id)
    if (!food) return
    if (pet.hunger > 90) return setSay(t.full)
    if (food.cost > data.stars) return setSay(t.needStars)
    setData({
      ...data,
      stars: data.stars - food.cost + (food.cost ? 0 : 1),
      pet: { ...pet, hunger: Math.min(100, pet.hunger + food.hunger), fun: Math.min(100, pet.fun + food.fun) },
    })
    setSay(random(t.yum))
  }

  function played(lines: number) {
    setPlaying(false)
    setData({
      ...data,
      stars: data.stars + lines,
      pet: { ...pet, fun: Math.min(100, pet.fun + 15 + lines * 5), energy: Math.max(0, pet.energy - 10) },
    })
    setSay(random(t.played))
  }

  function washed(done: boolean) {
    setWashing(false)
    if (done) care({ clean: 100, poops: 0, spots: [] }, true, t.washed)
  }

  function scoop(spot: number) {
    const spots = poopSpots(pet).filter((s) => s !== spot)
    setData({
      ...data,
      stars: data.stars + 1,
      pet: { ...pet, poops: spots.length, spots, clean: Math.min(100, pet.clean + 5) },
    })
    setSay(random(t.scooped))
  }

  function cuddle() {
    if (!data.kind) return
    if (!lovesYou(data.kind, pet)) {
      setSay(pet.hunger < 60 ? t.feedFirst : t.playFirst)
      return
    }
    setHearts(hearts + 1)
    setSay(random(t.love[data.kind]))
  }

  function dress(picked: ItemId[]) {
    if (picked.join() !== data.worn.join()) setSay(t.newLook)
    setData({ ...data, worn: picked })
    setTab('home')
  }

  function pick(kind: Kind, picked = '') {
    const newName = namesItself(kind) ? '' : picked
    setData({ ...data, kind, name: newName, pet: newPet() })
    lastStage.current = 'baby'
    setSay(t.hello(newName || t.names[kind]))
    setTab('home')
  }

  const rename = (picked: string) => setData({ ...data, name: picked })

  const toggleLang = () => setData({ ...data, lang: data.lang === 'en' ? 'zh' : 'en' })

  const age = t.ageText(Math.floor(((pet.dead ? (pet.diedAt ?? Date.now()) : Date.now()) - pet.born) / 60000))
  const restart = () => setData({ ...data, kind: null })

  const stats: [GlyphName, string | number, string][] = [
    ['star', data.stars, t.stars],
    ['age', age, t.age],
    ['closet', `${items.filter((i) => i.cost <= data.stars).length}/${items.length}`, t.outfits],
  ]

  if (!data.kind) {
    return (
      <div className="app" style={{ '--accent': accent }}>
        <main className="screen">
          <Pick t={t} onPick={pick} onLang={toggleLang} />
        </main>
      </div>
    )
  }

  const tabs: [Tab, GlyphName, string][] = [
    ['home', 'home', t.home],
    ['closet', 'closet', t.closet],
    ['me', 'paw', t.me],
  ]

  return (
    <div className="app" style={{ '--accent': accent }}>
      <header className="topbar">
        <span className="brand">{t.appName}</span>
        <nav className="tabs">
          {tabs.map(([id, icon, label]) => (
            <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>
              <Glyph name={icon} size={20} />
              {label}
            </button>
          ))}
        </nav>
      </header>
      {playing && <Blocks t={t} onDone={played} />}
      <main className="screen">
        {tab === 'home' && (
          <Home
            t={t}
            kind={data.kind}
            name={name}
            stage={stage}
            pet={pet}
            age={age}
            stars={data.stars}
            worn={data.worn}
            say={say}
            hearts={hearts}
            washing={washing}
            onAct={act}
            onEat={eat}
            onPet={cuddle}
            onWashed={washed}
            onScoop={scoop}
            onCloset={() => setTab('closet')}
            onRestart={restart}
          />
        )}
        {tab === 'closet' && <Wardrobe t={t} kind={data.kind} worn={data.worn} stars={data.stars} onDone={dress} />}
        {tab === 'me' && (
          <Me
            t={t}
            kind={data.kind}
            name={name}
            stage={stage}
            dead={pet.dead}
            stats={stats}
            worn={data.worn}
            onLang={toggleLang}
            onChange={restart}
            onRename={rename}
          />
        )}
      </main>
    </div>
  )
}
