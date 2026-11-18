import { useEffect, useState } from 'react'
import { Cake, House, PawPrint, Shirt, Star } from 'lucide-react'
import Home from './Home'
import Wardrobe from './Wardrobe'
import Me from './Me'
import Pick from './Pick'
import { items, kinds, live, lovesYou, newPet } from './data'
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
      else care({ fun: Math.min(100, pet.fun + 20), energy: pet.energy - 10 }, pet.fun < 90, random(t.played))
    } else if (kind === 'wash') care({ clean: 100, poops: 0 }, pet.clean < 90 || pet.poops > 0, t.washed)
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
    [Star, data.stars, t.stars],
    [Cake, age, t.age],
    [Shirt, `${items.filter((i) => i.cost <= data.stars).length}/${items.length}`, t.outfits],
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

  if (tab === 'closet') {
    return (
      <div className="app" style={{ '--accent': accent }}>
        <Wardrobe t={t} kind={data.kind} worn={data.worn} stars={data.stars} onDone={dress} />
      </div>
    )
  }

  return (
    <div className="app" style={{ '--accent': accent }}>
      <main className="screen">
        {tab === 'home' ? (
          <Home
            t={t}
            kind={data.kind}
            pet={pet}
            age={age}
            stars={data.stars}
            worn={data.worn}
            say={say}
            hearts={hearts}
            onAct={act}
            onPet={cuddle}
            onCloset={() => setTab('closet')}
            onRestart={restart}
          />
        ) : (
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
      <nav className="tabs">
        <button className={tab === 'home' ? 'active' : ''} onClick={() => setTab('home')}>
          <House size={22} />
          {t.home}
        </button>
        <button onClick={() => setTab('closet')}>
          <Shirt size={22} />
          {t.closet}
        </button>
        <button className={tab === 'me' ? 'active' : ''} onClick={() => setTab('me')}>
          <PawPrint size={22} />
          {t.me}
        </button>
      </nav>
    </div>
  )
}
