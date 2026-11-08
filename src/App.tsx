import { useEffect, useState } from 'react'
import Today from './Today'
import { startGoals } from './data'
import { strings } from './strings'

const today = new Date().toDateString()
const defaults = { day: today, goals: startGoals, stars: 0, worn: [] }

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
  const t = strings.en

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

  return (
    <div className="app">
      <main className="screen">
        <Today t={t} goals={data.goals} stars={data.stars} worn={[]} onToggle={toggle} />
      </main>
    </div>
  )
}
