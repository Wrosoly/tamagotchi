import { useEffect, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsDown, RotateCw } from 'lucide-react'

const W = 10
const H = 20

const shapes = [
  [[1, 1, 1, 1]],
  [
    [1, 1],
    [1, 1],
  ],
  [
    [0, 1, 0],
    [1, 1, 1],
  ],
  [
    [1, 0, 0],
    [1, 1, 1],
  ],
  [
    [0, 0, 1],
    [1, 1, 1],
  ],
  [
    [1, 1, 0],
    [0, 1, 1],
  ],
  [
    [0, 1, 1],
    [1, 1, 0],
  ],
]

const colors = ['#52c7de', '#f2c14e', '#c86bd6', '#6f86e0', '#e88a3c', '#e8475f', '#62cf8f']

const keys = {
  ArrowLeft: 'left',
  a: 'left',
  ArrowRight: 'right',
  d: 'right',
  ArrowUp: 'rotate',
  w: 'rotate',
  ArrowDown: 'down',
  s: 'down',
  ' ': 'drop',
}

const empty = () => Array.from({ length: H }, () => Array(W).fill(0))

const rotate = (m) => m[0].map((_, i) => m.map((row) => row[i]).reverse())

function newPiece() {
  const k = Math.floor(Math.random() * shapes.length)
  return { m: shapes[k], c: k + 1, x: 3, y: 0 }
}

function fits(board, p) {
  return p.m.every((row, dy) =>
    row.every((v, dx) => {
      const x = p.x + dx
      const y = p.y + dy
      return !v || (x >= 0 && x < W && y < H && !board[y][x])
    }),
  )
}

function merge(board, p) {
  const next = board.map((row) => [...row])
  p.m.forEach((row, dy) => row.forEach((v, dx) => v && (next[p.y + dy][p.x + dx] = p.c)))
  return next
}

function lock(g, p) {
  const kept = merge(g.board, p).filter((row) => row.some((v) => !v))
  const cleared = H - kept.length
  const board = [...empty().slice(0, cleared), ...kept]
  const piece = newPiece()
  return { board, piece, lines: g.lines + cleared, over: !fits(board, piece) }
}

function step(g, action) {
  if (g.over) return g
  const p = { ...g.piece }
  if (action === 'left') p.x--
  if (action === 'right') p.x++
  if (action === 'rotate') p.m = rotate(p.m)
  if (action === 'down') p.y++
  if (action === 'drop') {
    while (fits(g.board, { ...p, y: p.y + 1 })) p.y++
    return lock(g, p)
  }
  if (fits(g.board, p)) return { ...g, piece: p }
  return action === 'down' ? lock(g, g.piece) : g
}

export default function Blocks({ t, onDone }) {
  const [game, setGame] = useState(() => ({ board: empty(), piece: newPiece(), lines: 0, over: false }))
  const speed = Math.max(150, 650 - game.lines * 25)

  useEffect(() => {
    if (game.over) return
    const timer = setInterval(() => setGame((g) => step(g, 'down')), speed)
    return () => clearInterval(timer)
  }, [speed, game.over])

  useEffect(() => {
    function press(e) {
      const action = keys[e.key]
      if (!action) return
      e.preventDefault()
      setGame((g) => step(g, action))
    }
    window.addEventListener('keydown', press)
    return () => window.removeEventListener('keydown', press)
  }, [])

  const cells = game.over ? game.board : merge(game.board, game.piece)
  const move = (action) => setGame((g) => step(g, action))

  return (
    <div className="game">
      <div className="card game-panel">
        <div className="game-head">
          <h2>{t.blocks}</h2>
          <span>
            {t.lines} {game.lines}
          </span>
        </div>
        <div className="board-wrap">
          <div className="board">
            {cells.flat().map((v, i) => (
              <span key={i} className={v ? 'cell on' : 'cell'} style={v ? { '--c': colors[v - 1] } : undefined} />
            ))}
          </div>
          {game.over && (
            <div className="over">
              <h2>{t.gameOver}</h2>
              <p>{t.earned(game.lines)}</p>
              <button className="done-btn" onClick={() => onDone(game.lines)}>
                {t.back}
              </button>
            </div>
          )}
        </div>
        <div className="pad">
          <button className="pill" tabIndex={-1} onClick={() => move('left')} aria-label="Left">
            <ChevronLeft />
          </button>
          <button className="pill" tabIndex={-1} onClick={() => move('rotate')} aria-label="Rotate">
            <RotateCw />
          </button>
          <button className="pill" tabIndex={-1} onClick={() => move('right')} aria-label="Right">
            <ChevronRight />
          </button>
          <button className="pill" tabIndex={-1} onClick={() => move('down')} aria-label="Down">
            <ChevronDown />
          </button>
          <button className="pill" tabIndex={-1} onClick={() => move('drop')} aria-label="Drop">
            <ChevronsDown />
          </button>
        </div>
        <small className="keys">{t.keysHint}</small>
        {!game.over && (
          <button className="pill" tabIndex={-1} onClick={() => onDone(game.lines)}>
            {t.quit}
          </button>
        )}
      </div>
    </div>
  )
}
