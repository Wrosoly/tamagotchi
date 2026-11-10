import { useEffect, useState } from 'react'
import Today from './Today'
import Wardrobe from './Wardrobe'
import Me from './Me'
import { items, startGoals, tints } from './data'
import { strings } from './strings'

const today = new Date().toDateString()
const yesterday = new Date(Date.now() - 864e5).toDateString()

const defaults = {
  day: today,
  goals: startGoals,
  stars: 0,
  worn: ['glasses'],
  streak: 0,
  lastFullDay: '',
  lang: navigator.language.startsWith('zh') ? 'zh' : 'en',
}

function load() {
  try {
    const saved = { ...defaults, ...JSON.parse(localStorage.getItem('sprout-pal-v2')) }
    if (saved.day !== today) {
      saved.goals = saved.goals.map((g) => ({ ...g, done: false }))
      saved.day = today
    }
    return saved
  } catch {
    return defaults
  }
}

export default function App() {
  const [data, setData] = useState(load)
  const [tab, setTab] = useState('today')
  const [say, setSay] = useState('')
  const t = strings[data.lang]
  const worn = items.filter((i) => data.worn.includes(i.id))

  useEffect(() => {
    try {
      localStorage.setItem('sprout-pal-v2', JSON.stringify(data))
    } catch {}
    document.documentElement.lang = data.lang === 'zh' ? 'zh-CN' : 'en'
  }, [data])

  useEffect(() => {
    if (!say) return
    const timer = setTimeout(() => setSay(''), 2500)
    return () => clearTimeout(timer)
  }, [say])

  function toggle(id) {
    const goal = data.goals.find((g) => g.id === id)
    const goals = data.goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g))
    const allDone = goals.every((g) => g.done)
    const next = { ...data, goals, stars: Math.max(0, data.stars + (goal.done ? -1 : 1)) }

    if (allDone && data.lastFullDay !== today) {
      next.streak = data.lastFullDay === yesterday ? data.streak + 1 : 1
      next.lastFullDay = today
    }

    setData(next)
    if (goal.done) setSay(t.oops)
    else if (allDone) setSay(t.madeIt)
    else setSay(t.cheers[Math.floor(Math.random() * t.cheers.length)])
  }

  function dress(picked) {
    if (picked.join() !== data.worn.join()) setSay(t.newLook)
    setData({ ...data, worn: picked })
    setTab('today')
  }

  function addGoal(name) {
    const goal = { id: Date.now(), name, time: 'anytime', icon: '⭐', tint: tints[data.goals.length % tints.length], done: false }
    setData({ ...data, goals: [...data.goals, goal] })
  }

  function removeGoal(id) {
    setData({ ...data, goals: data.goals.filter((g) => g.id !== id) })
  }

  const doneCount = data.goals.filter((g) => g.done).length
  const streak = [today, yesterday].includes(data.lastFullDay) ? data.streak : 0
  const stats = [
    ['⭐', data.stars, t.stars],
    ['🔥', streak, t.streak],
    ['✅', `${doneCount}/${data.goals.length}`, t.doneToday],
    ['👕', `${items.filter((i) => i.cost <= data.stars).length}/${items.length}`, t.unlocked],
  ]

  if (tab === 'closet') {
    return (
      <div className="app">
        <Wardrobe t={t} worn={data.worn} stars={data.stars} onDone={dress} />
      </div>
    )
  }

  return (
    <div className="app">
      <main className="screen">
        {tab === 'today' ? (
          <Today
            t={t}
            goals={data.goals}
            stars={data.stars}
            worn={worn}
            say={say}
            onToggle={toggle}
            onCloset={() => setTab('closet')}
          />
        ) : (
          <Me
            t={t}
            stats={stats}
            goals={data.goals}
            worn={worn}
            onLang={() => setData({ ...data, lang: data.lang === 'en' ? 'zh' : 'en' })}
            onAdd={addGoal}
            onRemove={removeGoal}
          />
        )}
      </main>
      <nav className="tabs">
        <button className={tab === 'today' ? 'active' : ''} onClick={() => setTab('today')}>
          <span>🏠</span>
          {t.today}
        </button>
        <button onClick={() => setTab('closet')}>
          <span>👕</span>
          {t.closet}
        </button>
        <button className={tab === 'me' ? 'active' : ''} onClick={() => setTab('me')}>
          <span>🦊</span>
          {t.me}
        </button>
      </nav>
    </div>
  )
}
