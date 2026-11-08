import { useEffect, useState } from 'react'
import Today from './Today'
import Wardrobe from './Wardrobe'
import { items, startGoals } from './data'
import { strings } from './strings'

const today = new Date().toDateString()
const defaults = { day: today, goals: startGoals, stars: 0, worn: ['glasses'] }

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
  const t = strings.en
  const worn = items.filter((i) => data.worn.includes(i.id))

  useEffect(() => {
    try {
      localStorage.setItem('sprout-pal-v2', JSON.stringify(data))
    } catch {}
  }, [data])

  function toggle(id) {
    const goal = data.goals.find((g) => g.id === id)
    setData({
      ...data,
      stars: Math.max(0, data.stars + (goal.done ? -1 : 1)),
      goals: data.goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)),
    })
  }

  function dress(picked) {
    setData({ ...data, worn: picked })
    setTab('today')
  }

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
        <Today
          t={t}
          goals={data.goals}
          stars={data.stars}
          worn={worn}
          onToggle={toggle}
          onCloset={() => setTab('closet')}
        />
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
      </nav>
    </div>
  )
}
