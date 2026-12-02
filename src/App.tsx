import { useEffect, useState } from 'react'
import Glyph from './Glyph'
import Home from './Home'
import Wardrobe from './Wardrobe'
import Me from './Me'
import Pick from './Pick'
import Blocks from './Blocks'
import { items, kinds, live, lovesYou, newPet, poopSpots } from './data'
import { strings } from './strings'

const defaults = {
  kind: null,
  pet: newPet(),
  stars: 0,
  worn: ['glasses'],
  lang: navigator.language.startsWith('zh') ? 'zh' : 'en',
}

const random = (list) => list[Math.floor(Math.random() * list.length)]

function load() {
  try {
    const saved = { ...defaults, ...JSON.parse(localStorage.getItem('sprout-pal-pet')) }
    return { ...saved, pet: live({ ...newPet(), ...saved.pet }, Date.now()) }
  } catch {
    return defaults
  }
}

export default function App() {
  const [data, setData] = useState(load)
  const [tab, setTab] = useState('home')
  const [say, setSay] = useState('')
  const [hearts, setHearts] = useState(0)
  const [washing, setWashing] = useState(false)
  const [playing, setPlaying] = useState(false)
  const t = strings[data.lang]
  const accent = kinds.find((k) => k.id === data.kind)?.accent ?? kinds[0].accent
  const { pet } = data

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
    if (!say) return
    const timer = setTimeout(() => setSay(''), 2500)
    return () => clearTimeout(timer)
  }, [say])

  function care(changes, helped, line) {
    setData({ ...data, pet: { ...pet, ...changes }, stars: data.stars + (helped ? 1 : 0) })
    setSay(line)
  }

  function act(kind) {
    if (kind === 'sleep') care({ asleep: !pet.asleep }, false, pet.asleep ? t.morning : t.night)
    else if (kind === 'feed') {
      if (pet.hunger > 90) setSay(t.full)
      else care({ hunger: Math.min(100, pet.hunger + 25) }, true, random(t.yum))
    } else if (kind === 'play') {
      if (pet.energy < 15) setSay(t.tired)
      else setPlaying(true)
    } else if (kind === 'wash') setWashing(true)
  }

  function played(lines) {
    setPlaying(false)
    setData({
      ...data,
      stars: data.stars + lines,
      pet: { ...pet, fun: Math.min(100, pet.fun + 15 + lines * 5), energy: Math.max(0, pet.energy - 10) },
    })
    setSay(random(t.played))
  }

  function washed(done) {
    setWashing(false)
    if (done) care({ clean: 100, poops: 0, spots: [] }, true, t.washed)
  }

  function scoop(spot) {
    const spots = poopSpots(pet).filter((s) => s !== spot)
    setData({ ...data, pet: { ...pet, poops: spots.length, spots } })
  }

  function cuddle() {
    if (!lovesYou(data.kind, pet)) {
      setSay(pet.hunger < 60 ? t.feedFirst : t.playFirst)
      return
    }
    setHearts(hearts + 1)
    setSay(random(t.love[data.kind]))
  }

  function dress(picked) {
    if (picked.join() !== data.worn.join()) setSay(t.newLook)
    setData({ ...data, worn: picked })
    setTab('home')
  }

  function pick(kind) {
    setData({ ...data, kind, pet: newPet() })
    setSay(t.hello(t.names[kind]))
    setTab('home')
  }

  const toggleLang = () => setData({ ...data, lang: data.lang === 'en' ? 'zh' : 'en' })

  const age = t.ageText(Math.floor(((pet.dead ? pet.diedAt : Date.now()) - pet.born) / 60000))
  const restart = () => setData({ ...data, kind: null })

  const stats = [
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

  const tabs = [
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
            pet={pet}
            age={age}
            stars={data.stars}
            worn={data.worn}
            say={say}
            hearts={hearts}
            washing={washing}
            onAct={act}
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
            dead={pet.dead}
            stats={stats}
            worn={data.worn}
            onLang={toggleLang}
            onChange={restart}
          />
        )}
      </main>
    </div>
  )
}
