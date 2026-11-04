import { useState } from 'react'
import Pet from './Pet'

const startHabits = [
  { id: 1, icon: '🪥', name: 'Brush teeth', done: false },
  { id: 2, icon: '📚', name: 'Read 10 minutes', done: false },
  { id: 3, icon: '🧸', name: 'Tidy up toys', done: false },
  { id: 4, icon: '💧', name: 'Drink water', done: false },
  { id: 5, icon: '🛏️', name: 'Make the bed', done: false },
]

export default function App() {
  const [habits, setHabits] = useState(startHabits)

  const doneCount = habits.filter((h) => h.done).length
  const energy = Math.round((doneCount / habits.length) * 100)
  const mood = energy >= 60 ? 'happy' : energy >= 20 ? 'okay' : 'sad'

  function toggle(id) {
    setHabits(habits.map((h) => (h.id === id ? { ...h, done: !h.done } : h)))
  }

  return (
    <div className="app">
      <header className="top">
        <h1>Sprout Pal</h1>
      </header>

      <section className="pet-card">
        <Pet mood={mood} color="#ffc56e" />
        <h2>Pip</h2>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${energy}%` }} />
        </div>
        <p className="energy">Energy {energy}%</p>
      </section>

      <h3>Today's habits</h3>
      <ul className="habits">
        {habits.map((h) => (
          <li key={h.id}>
            <button className={h.done ? 'habit done' : 'habit'} onClick={() => toggle(h.id)}>
              <span className="icon">{h.icon}</span>
              <span className="name">{h.name}</span>
              <span className="check">{h.done ? '✓' : ''}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
