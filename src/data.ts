export const items = [
  { id: 'bow', emoji: '🎀', slot: 'head', cost: 0, x: 140, y: 48, size: 40 },
  { id: 'glasses', emoji: '👓', slot: 'face', cost: 0, x: 100, y: 92, size: 60 },
  { id: 'scarf', emoji: '🧣', slot: 'neck', cost: 0, x: 100, y: 140, size: 50 },
  { id: 'cap', emoji: '🧢', slot: 'head', cost: 3, x: 100, y: 38, size: 58 },
  { id: 'backpack', emoji: '🎒', slot: 'back', cost: 5, x: 150, y: 166, size: 44 },
  { id: 'shades', emoji: '🕶️', slot: 'face', cost: 8, x: 100, y: 90, size: 60 },
  { id: 'flower', emoji: '🌼', slot: 'head', cost: 10, x: 62, y: 46, size: 36 },
  { id: 'crown', emoji: '👑', slot: 'head', cost: 15, x: 100, y: 34, size: 52 },
  { id: 'medal', emoji: '🏅', slot: 'neck', cost: 20, x: 100, y: 150, size: 34 },
]

export const slots = [
  { id: 'all', icon: '✨' },
  { id: 'head', icon: '🎩' },
  { id: 'face', icon: '👀' },
  { id: 'neck', icon: '🧣' },
  { id: 'back', icon: '🎒' },
]

export const needs = [
  { id: 'hunger', icon: '🍎' },
  { id: 'fun', icon: '🎾' },
  { id: 'energy', icon: '⚡' },
  { id: 'clean', icon: '🫧' },
]

const clamp = (n) => Math.max(0, Math.min(100, n))

export function newPet(now = Date.now()) {
  return { hunger: 80, fun: 80, energy: 80, clean: 80, asleep: false, last: now }
}

export function live(pet, now) {
  const minutes = (now - pet.last) / 60000
  const next = {
    ...pet,
    last: now,
    hunger: clamp(pet.hunger - minutes * (pet.asleep ? 1 : 3)),
    fun: clamp(pet.fun - minutes * (pet.asleep ? 0 : 2)),
    energy: clamp(pet.energy + minutes * (pet.asleep ? 8 : -1.5)),
    clean: clamp(pet.clean - minutes),
  }
  if (next.asleep && next.energy === 100) next.asleep = false
  return next
}
