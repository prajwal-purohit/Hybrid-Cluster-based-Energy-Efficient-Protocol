import { useEffect, useMemo, useState } from 'react'
import {
  Download,
  RotateCcw,
  SlidersHorizontal,
  ChevronDown,
  Play,
  ArrowUpRight,
} from 'lucide-react'
import {
  defaults,
  toCsv,
  type Settings,
  type Sample,
} from '../model/experiment'
import ModelWorker from '../model/worker?worker&inline'
import { repo } from '../content/project'
import './simulator.css'

const metrics = {
  alive: [
    'Alive nodes',
    'Sensors with energy left at the end of each round. A sleeping sensor still counts as alive.',
  ],
  energy: [
    'Energy',
    'Total remaining battery energy across all living sensors, measured in joules.',
  ],
  sent: [
    'Packets sent',
    'Cumulative packet attempts, including the five packets counted for each head transmission.',
  ],
  received: [
    'Received',
    'Cumulative packets counted as received across both communication stages.',
  ],
  pdr: [
    'Delivery ratio',
    'Packets received divided by packets sent in that round (PDR). Gaps indicate no attempts. The script gives HC-EEP higher reception probabilities.',
  ],
}
type Metric = keyof typeof metrics
const protocols = ['hybrid', 'leach'] as const
const format = (n: number) => n.toLocaleString('en-US')
function value(v: number | null, key: Metric) {
  if (v === null) return '—'
  if (key === 'pdr') return (v * 100).toFixed(1) + '%'
  if (key === 'energy') return v.toFixed(2) + ' J'
  return format(v)
}
const ticks = [0, 1, 2, 3, 4]

function Plot({ data, metric }: { data: Sample[]; metric: Metric }) {
  const end = data.length - 1
  const [round, setRound] = useState(end)
  const { top, lines } = useMemo(() => {
    const max =
      metric === 'pdr'
        ? 1
        : Math.max(
            ...data.map((d) => Math.max(d.hybrid[metric], d.leach[metric])),
          )
    const top =
      metric === 'sent' || metric === 'received'
        ? Math.ceil(max / 4000) * 4000
        : max
    const lines = protocols.map((p) => {
      let path = '',
        pen = false
      for (const sample of data) {
        const v = sample[p][metric]
        if (v === null) {
          pen = false
          continue
        }
        path +=
          (pen ? 'L' : 'M') +
          ((sample.round / end) * 1000).toFixed(2) +
          ' ' +
          (250 * (1 - v / top)).toFixed(2)
        pen = true
      }
      return path
    })
    return { top, lines }
  }, [data, end, metric])
  const axis = (v: number) =>
    metric === 'pdr'
      ? v * 100 + '%'
      : v >= 1000
        ? +(v / 1000).toFixed(1) + 'k'
        : String(+v.toFixed(2))
  return (
    <>
      <div className="readings">
        {protocols.map((p, i) => (
          <div key={p} className={p}>
            <span>{i ? 'LEACH' : 'HC-EEP'}</span>
            <b>{value(data[round][p][metric], metric)}</b>
          </div>
        ))}
        <div className="at">
          <span>Round</span>
          <b>{format(round)}</b>
        </div>
      </div>
      <div className="chart">
        {ticks.map((i) => (
          <div className="gridline" style={{ top: i * 25 + '%' }} key={i}>
            <span>{axis((top * (4 - i)) / 4)}</span>
          </div>
        ))}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 250"
          preserveAspectRatio="none"
        >
          {[1, 0].map((i) => (
            <path
              key={i}
              d={lines[i]}
              fill="none"
              strokeWidth={metric === 'pdr' ? 1 : 2.5}
              stroke={i ? '#75acff' : '#55eed0'}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <div className="cursor" style={{ left: (100 * round) / end + '%' }}>
          {protocols.map((p) => {
            const v = data[round][p][metric]
            return v === null ? null : (
              <i
                className={p}
                key={p}
                style={{ top: 100 * (1 - v / top) + '%' }}
              />
            )
          })}
        </div>
        <input
          type="range"
          min="0"
          max={end}
          step="1"
          value={round}
          onChange={(e) => setRound(+e.target.value)}
          aria-label="Inspect simulation round"
          aria-valuetext={`Round ${round}, HC-EEP ${value(data[round].hybrid[metric], metric)}, LEACH ${value(data[round].leach[metric], metric)}`}
        />
        <div className="axis">
          {ticks.map((i) => (
            <span key={i}>{format((end * i) / 4)}</span>
          ))}
        </div>
      </div>
      <p className="hint">
        {metrics[metric][1]} Drag across the chart to inspect a round.
      </p>
    </>
  )
}
const options = [
  ['count', 'Sensor nodes', [50, 100, 150, 200]],
  ['initial', 'Energy per node (J)', [0.25, 0.5, 0.75, 1]],
  ['rounds', 'Rounds', [1000, 2000, 3000, 5000]],
] as const
function save(data: Sample[], settings: Settings) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([toCsv(data, settings)], { type: 'text/csv;charset=utf-8' }),
  )
  a.download = 'hc-eep-seed-' + settings.seed + '.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export default function Simulator() {
  const [settings, setSettings] = useState(defaults)
  const [metric, setMetric] = useState<Metric>('alive')
  const [result, setResult] = useState<{
    data: Sample[]
    config: Settings
  } | null>(null)
  const [error, setError] = useState(false)
  const busy = result?.config !== settings && !error
  useEffect(() => {
    let worker: Worker
    try {
      worker = new ModelWorker()
      worker.onmessage = ({ data }: MessageEvent<Sample[]>) => {
        setResult({ data, config: settings })
        worker.terminate()
      }
      worker.onerror = () => {
        setError(true)
        worker.terminate()
      }
      worker.postMessage(settings)
    } catch {
      setError(true)
    }
    return () => worker?.terminate()
  }, [settings])
  function run(s: Settings) {
    setError(false)
    setSettings({ ...s })
    setResult(null)
  }
  return (
    <section className="section" id="simulator">
      <div className="wrap">
        <div className="eyebrow">
          <span />
          Interactive simulator
        </div>
        <div className="simTitle">
          <h2>HC-EEP vs. LEACH</h2>
          <button
            className="button export"
            disabled={!result}
            onClick={() => result && save(result.data, result.config)}
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
        <p>
          Compare the two protocols on the same sensor field. This browser
          simulation adapts the team’s MATLAB comparison script.
        </p>
        <div className="lab">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const f = new FormData(e.currentTarget)
              run({
                count: Number(f.get('count')),
                initial: Number(f.get('initial')),
                rounds: Number(f.get('rounds')),
                seed: Number(f.get('seed')),
              })
            }}
          >
            <div className="labTitle">
              <SlidersHorizontal size={18} />
              Parameters
              <button
                className="icon"
                type="reset"
                aria-label="Reset to defaults"
                onClick={() => run(defaults)}
              >
                <RotateCcw />
              </button>
            </div>
            {options.map(([name, label, values]) => (
              <label key={name}>
                {label}
                <select name={name} defaultValue={defaults[name]}>
                  {values.map((n) => (
                    <option value={n} key={n}>
                      {format(n)}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <label>
              Random seed
              <input
                type="number"
                name="seed"
                required
                min={0}
                max={999999}
                defaultValue={defaults.seed}
              />
            </label>
            <button className="button primary" type="submit" disabled={busy}>
              <Play fill="currentColor" size={15} />
              {busy ? 'Running…' : 'Run simulation'}
            </button>
          </form>
          <div className="results">
            <div className="metrics">
              {(Object.keys(metrics) as Metric[]).map((k) => (
                <button
                  key={k}
                  aria-pressed={k === metric}
                  onClick={() => setMetric(k)}
                >
                  {metrics[k][0]}
                </button>
              ))}
            </div>
            {result ? (
              <>
                <div className="runInfo">
                  {result.config.count} nodes · {result.config.initial} J each ·{' '}
                  {format(result.config.rounds)} rounds · Seed{' '}
                  {result.config.seed}
                </div>
                <Plot data={result.data} metric={metric} />
              </>
            ) : (
              <p role="status">
                {error
                  ? 'The simulation could not start. Allow web workers in this browser and try again.'
                  : 'Computing both protocols…'}
              </p>
            )}
          </div>
        </div>
        <details className="assumptions">
          <summary>
            Model assumptions and limitations <ChevronDown />
          </summary>
          <p>
            Both protocols start at identical positions in a 100 × 100 m field.
            The sink sits at (50, 150) m. HC-EEP selects high-energy heads and
            uses a fuzzy sleep rule. The simplified LEACH baseline picks heads
            at random. The two branches account for radio costs differently.
          </p>
          <p>
            The source sets reception probabilities to 90% and 92% for HC-EEP
            and 80% and 85% for LEACH. A higher delivery ratio is therefore
            partly built in. Keeping more sensors alive can also mean sending
            fewer readings.
          </p>
          <p>
            The browser uses seeded random draws and end-of-round energy totals.
            The original MATLAB plots are in the report. The opening network
            illustration shows a separate multi-hop design.
          </p>
          <a
            className="inline"
            href={repo + '/blob/main/matlab/comparision.m'}
            target="_blank"
            rel="noreferrer"
          >
            View comparision.m <ArrowUpRight />
          </a>
        </details>
      </div>
    </section>
  )
}
