export const kinds = [
  { id: 'fox', accent: '#b8606f' },
  { id: 'sahur', accent: '#c4a457' },
  { id: 'dragon', accent: '#6a9f80' },
]

export const items = [
  { id: 'bow', slot: 'head', cost: 0 },
  { id: 'glasses', slot: 'face', cost: 0 },
  { id: 'scarf', slot: 'neck', cost: 0 },
  { id: 'hat', slot: 'head', cost: 3 },
  { id: 'backpack', slot: 'back', cost: 5 },
  { id: 'shades', slot: 'face', cost: 8 },
  { id: 'flower', slot: 'head', cost: 10 },
  { id: 'crown', slot: 'head', cost: 15 },
  { id: 'medal', slot: 'neck', cost: 20 },
]

export const slots = ['all', 'head', 'face', 'neck', 'back']

export const foods = [
  { id: 'apple', glyph: 'feed', cost: 0, hunger: 25, fun: 0 },
  { id: 'fish', glyph: 'fish', cost: 3, hunger: 50, fun: 0 },
  { id: 'cake', glyph: 'cake', cost: 6, hunger: 30, fun: 25 },
]

export const stages = [
  { id: 'baby', until: 30, size: 0.7 },
  { id: 'kid', until: 180, size: 0.85 },
  { id: 'adult', until: Infinity, size: 1 },
]

export const stageOf = (pet, now) => {
  const minutes = ((pet.dead ? pet.diedAt : now) - pet.born) / 60000
  return stages.find((s) => minutes < s.until)
}

export const namesItself = (kind) => kind === 'sahur'

export const needs = ['hunger', 'fun', 'energy', 'clean']

const clamp = (n) => Math.max(0, Math.min(100, n))

export function newPet(now = Date.now()) {
  return {
    hunger: 80,
    fun: 80,
    energy: 80,
    clean: 80,
    asleep: false,
    poops: 0,
    hungrySince: 0,
    dead: false,
    born: now,
    last: now,
    nextPoop: now + 180000,
  }
}

export const starveTime = 30 * 60000

export const lovesYou = (kind, pet) => kind !== 'sahur' || (pet.hunger >= 60 && pet.fun >= 60)

export const poopSpots = (pet) => (pet.spots ?? [0, 1, 2]).slice(0, pet.poops)

export function live(pet, now) {
  if (pet.dead) return pet
  const minutes = (now - pet.last) / 60000
  const hungerRate = pet.asleep ? 1 : 3
  const next = {
    ...pet,
    last: now,
    hunger: clamp(pet.hunger - minutes * hungerRate),
    fun: clamp(pet.fun - minutes * (pet.asleep ? 0 : 2)),
    energy: clamp(pet.energy + minutes * (pet.asleep ? 8 : -1.5)),
    clean: clamp(pet.clean - minutes * (1 + pet.poops * 2)),
  }
  if (!pet.asleep && now > pet.nextPoop) {
    const spots = poopSpots(pet)
    const free = [0, 1, 2].find((i) => !spots.includes(i))
    if (free !== undefined) {
      next.poops = spots.length + 1
      next.spots = [...spots, free]
    }
    next.nextPoop = now + 180000
  }
  if (next.asleep && next.energy === 100) next.asleep = false
  if (next.hunger > 0) next.hungrySince = 0
  else if (!pet.hungrySince) next.hungrySince = pet.last + (pet.hunger / hungerRate) * 60000
  if (next.hungrySince && now - next.hungrySince > starveTime) {
    next.dead = true
    next.diedAt = next.hungrySince + starveTime
  }
  return next
}
