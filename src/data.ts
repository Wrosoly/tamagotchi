export const items = [
  { id: 'bow', emoji: '🎀', slot: 'head', cost: 0 },
  { id: 'glasses', emoji: '👓', slot: 'face', cost: 0 },
  { id: 'scarf', emoji: '🧣', slot: 'neck', cost: 0 },
  { id: 'cap', emoji: '🧢', slot: 'head', cost: 3 },
  { id: 'backpack', emoji: '🎒', slot: 'back', cost: 5 },
  { id: 'shades', emoji: '🕶️', slot: 'face', cost: 8 },
  { id: 'flower', emoji: '🌼', slot: 'head', cost: 10 },
  { id: 'crown', emoji: '👑', slot: 'head', cost: 15 },
  { id: 'medal', emoji: '🏅', slot: 'neck', cost: 20 },
]

export const slots = [
  { id: 'all', icon: '✨' },
  { id: 'head', icon: '🎩' },
  { id: 'face', icon: '👀' },
  { id: 'neck', icon: '🧣' },
  { id: 'back', icon: '🎒' },
]

export const kinds = [
  { id: 'fox', icon: '🦊' },
  { id: 'sahur', icon: '🪵' },
  { id: 'dragon', icon: '🐉' },
]

export const needs = [
  { id: 'hunger', icon: '🍎' },
  { id: 'fun', icon: '🎾' },
  { id: 'energy', icon: '⚡' },
  { id: 'clean', icon: '🫧' },
]

const clamp = (n) => Math.max(0, Math.min(100, n))

export function newPet(now = Date.now()) {
  return {
    hunger: 80,
    fun: 80,
    energy: 80,
    clean: 80,
    asleep: false,
    poops: 0,
    born: now,
    last: now,
    nextPoop: now + 180000,
  }
}

export function live(pet, now) {
  const minutes = (now - pet.last) / 60000
  const next = {
    ...pet,
    last: now,
    hunger: clamp(pet.hunger - minutes * (pet.asleep ? 1 : 3)),
    fun: clamp(pet.fun - minutes * (pet.asleep ? 0 : 2)),
    energy: clamp(pet.energy + minutes * (pet.asleep ? 8 : -1.5)),
    clean: clamp(pet.clean - minutes * (1 + pet.poops * 2)),
  }
  if (!pet.asleep && now > pet.nextPoop) {
    next.poops = Math.min(pet.poops + 1, 3)
    next.nextPoop = now + 180000
  }
  if (next.asleep && next.energy === 100) next.asleep = false
  return next
}
