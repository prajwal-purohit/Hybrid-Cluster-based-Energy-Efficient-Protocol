// Browser adaptation of comparision.m. See docs/MODEL.md for the scope of the comparison.
export type Settings = {
  count: number
  initial: number
  rounds: number
  seed: number
}
export const defaults: Settings = {
  count: 100,
  initial: 0.5,
  rounds: 3000,
  seed: 42,
}
export type Reading = {
  alive: number
  energy: number
  sent: number
  received: number
  pdr: number | null
}
export type Sample = { round: number; hybrid: Reading; leach: Reading }
const bits = 4000,
  electronics = 50e-9,
  freeSpace = 10e-12,
  multipath = 0.0013e-12,
  aggregation = 5e-9
const receiveCost = bits * (electronics + aggregation)
const headFraction = 0.1
export function transmit(squaredDistance: number) {
  return (
    bits *
    (electronics +
      (squaredDistance < freeSpace / multipath
        ? freeSpace * squaredDistance
        : multipath * squaredDistance * squaredDistance))
  )
}

// The two near/far rules for each output share the same consequent.
// max(min(a,b),min(a,c)) = min(a,max(b,c)).
export function schedule(energyFraction: number, distance: number) {
  const low = Math.max(0, 1 - 2 * energyFraction)
  const high = Math.max(0, (4 * energyFraction - 1) / 3)
  const coverage = Math.max(1 - distance / 100, (distance - 80) / 120, 0)
  const sleep = Math.min(low, coverage)
  const active = Math.min(high, coverage)
  // Treat symmetric memberships as a tie even at the floating-point boundary.
  if (Math.abs(active - sleep) < 1e-14) return 0.5
  // Mirror the two non-overlapping triangles around 0.5 on a 101-point grid.
  let mass = 0,
    moment = 0
  for (let i = 0; i < 50; i++) {
    const triangle = 1 - i / 50
    const l = Math.min(triangle, sleep),
      r = Math.min(triangle, active)
    mass += l + r
    moment += (r - l) * (50 - i)
  }
  return mass === 0 ? 0.5 : 0.5 + moment / (100 * mass)
}

function generator(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
function reading(
  energy: number[],
  sent: number,
  received: number,
  pdr: number | null,
): Reading {
  let total = 0,
    alive = 0
  for (const e of energy)
    if (e > 0) {
      total += e
      alive++
    }
  return { alive, energy: total, sent, received, pdr }
}
export function simulate({ count, initial, rounds, seed }: Settings): Sample[] {
  const rand = generator(seed)
  const field = Array.from({ length: count }, () => ({
    x: rand() * 100,
    y: rand() * 100,
  }))
  const sink = field.map((n) => Math.hypot(n.x - 50, n.y - 150))
  const sinkTx = sink.map((d) => transmit(d * d))
  const distances = field.map((a) =>
    field.map((b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2),
  )
  const h = field.map(() => initial),
    l = h.slice()
  const ids = field.map((_, i) => i)
  const data: Sample[] = [
    { round: 0, hybrid: reading(h, 0, 0, null), leach: reading(l, 0, 0, null) },
  ]
  let hSent = 0,
    hReceived = 0,
    lSent = 0,
    lReceived = 0
  for (let round = 1; round <= rounds; round++) {
    const heads = ids
      .slice()
      .sort((a, b) => h[b] - h[a])
      .slice(0, Math.round(count * headFraction))
    let hs = 0,
      hr = 0,
      ls = 0,
      lr = 0
    for (const i of ids) {
      if (h[i] <= 0) continue
      if (schedule(h[i] / initial, sink[i]) <= 0.5) {
        h[i] -= 0.00001
        continue
      }
      let chosen = heads[0]
      for (const c of heads)
        if (distances[i][c] < distances[i][chosen]) chosen = c
      h[i] -= transmit(distances[i][chosen])
      h[chosen] -= receiveCost
      hs++
      if (rand() < 0.9) hr++
    }
    for (const c of heads)
      if (h[c] > 0) {
        h[c] -= sinkTx[c]
        hs += 5
        if (rand() < 0.92) hr += 5
      }
    for (const i of ids)
      if (l[i] > 0) {
        if (rand() < headFraction) {
          l[i] -= sinkTx[i] + bits * aggregation
          ls += 5
          if (rand() < 0.85) lr += 5
        } else {
          l[i] -= bits * electronics
          ls++
          if (rand() < 0.8) lr++
        }
      }
    hSent += hs
    hReceived += hr
    lSent += ls
    lReceived += lr
    data.push({
      round,
      hybrid: reading(h, hSent, hReceived, hs ? hr / hs : null),
      leach: reading(l, lSent, lReceived, ls ? lr / ls : null),
    })
  }
  return data
}
export function toCsv(data: Sample[], s: Settings) {
  const keys = [
    'alive',
    'energy_J',
    'sent_total',
    'received_total',
    'pdr_fraction',
  ]
  const header = [
    'seed',
    'nodes',
    'initial_J',
    'rounds',
    'round',
    ...['hc_eep', 'leach'].flatMap((p) => keys.map((k) => p + '_' + k)),
  ]
  const fields = (r: Reading) => [r.alive, r.energy, r.sent, r.received, r.pdr]
  return [
    header.join(','),
    ...data.map((d) =>
      [
        s.seed,
        s.count,
        s.initial,
        s.rounds,
        d.round,
        ...fields(d.hybrid),
        ...fields(d.leach),
      ].join(','),
    ),
  ].join('\r\n')
}
