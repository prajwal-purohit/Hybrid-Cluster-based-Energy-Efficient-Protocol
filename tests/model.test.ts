import test from 'node:test'
import assert from 'node:assert/strict'
import {
  defaults,
  simulate,
  schedule,
  transmit,
  toCsv,
} from '../src/model/experiment.ts'

test('radio model switches from squared to fourth-power distance', () => {
  assert.ok(Math.abs(transmit(0) - 0.0002) < 1e-12)
  assert.ok(
    Math.abs(transmit(40 ** 2) - 4000 * (50e-9 + 10e-12 * 40 ** 2)) < 1e-12,
  )
  assert.ok(
    Math.abs(transmit(120 ** 2) - 4000 * (50e-9 + 0.0013e-12 * 120 ** 4)) <
      1e-12,
  )
})
test('Mamdani scheduler follows low/high energy rules near and far', () => {
  for (const d of [50, 90, 155]) {
    assert.ok(schedule(1, d) > 0.5)
    assert.ok(schedule(0.2, d) < 0.5)
    assert.equal(schedule(0.4, d), 0.5)
  }
})
test('reproducible placement, packet outcomes and CSV', () => {
  const s = { ...defaults, rounds: 20 }
  const run = simulate(s)
  assert.deepEqual(run, simulate(s))
  assert.notDeepEqual(run, simulate({ ...s, seed: 0 }))
  assert.equal(run[1].hybrid.sent, 150)
  const csv = toCsv(run, s).split('\r\n')
  assert.equal(csv.length, 22)
  assert.ok(csv.every((row) => row.split(',').length === 15))
  assert.equal(csv[1].split(',')[9], '')
})
test('both series conserve counts and deplete energy across the default run', () => {
  const data = simulate(defaults)
  assert.equal(data.length, 3001)
  for (const key of ['hybrid', 'leach'] as const) {
    assert.equal(data[0][key].energy, 50)
    for (let i = 1; i < data.length; i++) {
      const prev = data[i - 1][key],
        curr = data[i][key]
      assert.ok(curr.alive >= 0 && curr.alive <= prev.alive)
      assert.ok(curr.energy >= 0 && curr.energy <= prev.energy)
      const received = curr.received - prev.received,
        sent = curr.sent - prev.sent
      assert.ok(received >= 0 && received <= sent)
      assert.equal(curr.pdr, sent ? received / sent : null)
    }
  }
})
test('depleted nodes stay offline with no packets or undefined ratios in CSV', () => {
  const s = { ...defaults, initial: 0.25, rounds: 5000, count: 50 }
  const run = simulate(s)
  for (const key of ['hybrid', 'leach'] as const) {
    const end = run.at(-1)![key]
    assert.equal(end.alive, 0)
    assert.equal(end.energy, 0)
    assert.equal(end.pdr, null)
  }
  assert.ok(!/NaN|undefined|Infinity/.test(toCsv(run, s)))
})
