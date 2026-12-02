import { useEffect, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsDown, RotateCw } from 'lucide-react'
import type { Strings } from './strings'

type Shape = number[][]
type Board = number[][]
type Action = 'left' | 'right' | 'rotate' | 'down' | 'drop'

interface Piece {
  m: Shape
  c: number
  x: number
  y: number
}

interface Game {
  board: Board
  piece: Piece
  next: Piece
  lines: number
  pieces: number
  over: boolean
}

const W = 10
const H = 20

const shapes: Shape[] = [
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

const keys: Record<string, Action> = {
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

const empty = (): Board => Array.from({ length: H }, () => Array<number>(W).fill(0))

const rotate = (m: Shape): Shape => m[0].map((_, i) => m.map((row) => row[i]).reverse())

function newPiece(): Piece {
  const k = Math.floor(Math.random() * shapes.length)
  return { m: shapes[k], c: k + 1, x: 3, y: 0 }
}

function fits(board: Board, p: Piece) {
  return p.m.every((row, dy) =>
    row.every((v, dx) => {
      const x = p.x + dx
      const y = p.y + dy
      return !v || (x >= 0 && x < W && y < H && !board[y][x])
    }),
  )
}

function merge(board: Board, p: Piece) {
  const next = board.map((row) => [...row])
  p.m.forEach((row, dy) => row.forEach((v, dx) => v && (next[p.y + dy][p.x + dx] = p.c)))
  return next
}

function spawn(piece: Piece): Piece {
  return { ...piece, x: 3, y: 0 }
}

function newGame(): Game {
  return { board: empty(), piece: newPiece(), next: newPiece(), lines: 0, pieces: 0, over: false }
}

function lock(g: Game, p: Piece): Game {
  const kept = merge(g.board, p).filter((row) => row.some((v) => !v))
  const cleared = H - kept.length
  const board = [...empty().slice(0, cleared), ...kept]
  const piece = spawn(g.next)
  return {
    board,
    piece,
    next: newPiece(),
    lines: g.lines + cleared,
    pieces: g.pieces + 1,
    over: !fits(board, piece),
  }
}

function step(g: Game, action: Action): Game {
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

function NextPiece({ piece, label }: { piece: Piece; label: string }) {
  const ox = Math.floor((4 - piece.m[0].length) / 2)
  const oy = Math.floor((4 - piece.m.length) / 2)
  return (
    <div className="next-piece" aria-label={label}>
      <small>{label}</small>
      <div className="next-grid">
        {Array.from({ length: 16 }, (_, i) => {
          const x = (i % 4) - ox
          const y = Math.floor(i / 4) - oy
          const on = piece.m[y]?.[x]
          return (
            <span
              key={i}
              className={on ? 'next-cell on' : 'next-cell'}
              style={on ? { '--c': colors[piece.c - 1] } : undefined}
            />
          )
        })}
      </div>
    </div>
  )
}

export default function Blocks({ t, onDone }: { t: Strings; onDone: (lines: number) => void }) {
  const [game, setGame] = useState(newGame)
  const speed = Math.max(120, 650 - game.pieces * 8 - game.lines * 20)

  useEffect(() => {
    if (game.over) return
    const timer = setInterval(() => setGame((g) => step(g, 'down')), speed)
    return () => clearInterval(timer)
  }, [speed, game.over])

  useEffect(() => {
    function press(e: KeyboardEvent) {
      const action = keys[e.key]
      if (!action) return
      e.preventDefault()
      setGame((g) => step(g, action))
    }
    window.addEventListener('keydown', press)
    return () => window.removeEventListener('keydown', press)
  }, [])

  const cells = game.over ? game.board : merge(game.board, game.piece)
  const move = (action: Action) => setGame((g) => step(g, action))

  return (
    <div className="game">
      <div className="card game-panel">
        <div className="game-head">
          <h2>{t.blocks}</h2>
          <div className="game-meta">
            <span>
              {t.lines} {game.lines}
            </span>
            <NextPiece piece={game.next} label={t.next} />
          </div>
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
