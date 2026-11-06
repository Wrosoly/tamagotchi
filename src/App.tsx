import { useEffect, useState } from 'react'
import Pet from './Pet'

const startHabits = [
  { id: 1, icon: '🪥', name: 'Brush teeth', done: false },
  { id: 2, icon: '📚', name: 'Read 10 minutes', done: false },
  { id: 3, icon: '🧸', name: 'Tidy up toys', done: false },
  { id: 4, icon: '💧', name: 'Drink water', done: false },
]

const icons = ['⭐', '🥦', '🎨', '🚲', '🎵', '🐶']
const colors = ['#ffc56e', '#a8d8ff', '#ffb3c7', '#c5b3ff']
const today = new Date().toDateString()

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem('sprout-pal'))
    if (saved.day !== today) {
      saved.habits = saved.habits.map((h) => ({ ...h, done: false }))
      saved.day = today
    }
    return saved
  } catch {
    return { day: today, habits: startHabits, stars: 0, color: colors[0] }
  }
}

export default function App() {
  const [data, setData] = useState(load)
  const [newName, setNewName] = useState('')
  const { habits, stars, color } = data

  useEffect(() => {
    try {
      localStorage.setItem('sprout-pal', JSON.stringify(data))
    } catch {}
  }, [data])

  const doneCount = habits.filter((h) => h.done).length
  const energy = habits.length ? Math.round((doneCount / habits.length) * 100) : 0
  const mood = energy >= 60 ? 'happy' : energy >= 20 ? 'okay' : 'sad'
  const level = Math.floor(stars / 10) + 1

  function toggle(id) {
    const habit = habits.find((h) => h.id === id)
    setData({
      ...data,
      stars: Math.max(0, stars + (habit.done ? -1 : 1)),
      habits: habits.map((h) => (h.id === id ? { ...h, done: !h.done } : h)),
    })
  }

  function addHabit(e) {
    e.preventDefault()
    if (!newName.trim()) return
    const icon = icons[habits.length % icons.length]
    setData({ ...data, habits: [...habits, { id: Date.now(), icon, name: newName.trim(), done: false }] })
    setNewName('')
  }

  function removeHabit(id) {
    setData({ ...data, habits: habits.filter((h) => h.id !== id) })
  }

  return (
    <div className="app">
      <header className="top">
        <h1>Sprout Pal</h1>
        <span className="stars">⭐ {stars}</span>
      </header>

      <section className="pet-card">
        <div style={{ transform: `scale(${Math.min(0.8 + level * 0.05, 1.2)})` }}>
          <Pet mood={mood} color={color} />
        </div>
        <h2>Pip · Level {level}</h2>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${energy}%` }} />
        </div>
        <p className="energy">Energy {energy}%</p>
        <div className="colors">
          {colors.map((c) => (
            <button
              key={c}
              className={c === color ? 'swatch picked' : 'swatch'}
              style={{ background: c }}
              onClick={() => setData({ ...data, color: c })}
              aria-label="Pet color"
            />
          ))}
        </div>
      </section>

      <h3>
        Today's habits <small>{doneCount}/{habits.length}</small>
      </h3>
      <ul className="habits">
        {habits.map((h) => (
          <li key={h.id}>
            <button className={h.done ? 'habit done' : 'habit'} onClick={() => toggle(h.id)}>
              <span className="icon">{h.icon}</span>
              <span className="name">{h.name}</span>
              <span className="check">{h.done ? '✓' : ''}</span>
            </button>
            <button className="remove" onClick={() => removeHabit(h.id)} aria-label="Remove habit">
              ×
            </button>
          </li>
        ))}
      </ul>

      <form className="add" onSubmit={addHabit}>
        <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="New habit..." />
        <button>Add</button>
      </form>
    </div>
  )
}
