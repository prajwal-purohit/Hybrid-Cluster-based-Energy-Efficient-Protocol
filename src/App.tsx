import { useState, useEffect } from 'react'
import {
  ArrowUpRight,
  ArrowUp,
  Play,
  FileText,
  Radio,
  Scan,
  Repeat2,
  BatteryCharging,
  Menu,
  X,
  ChevronDown,
  FileCode2,
  Presentation,
  RadioTower,
  Network,
  BrainCircuit,
  ChartNoAxesCombined,
} from 'lucide-react'
import { repo, papers, steps, team } from './content/project'
import Field from './components/Field'
import Simulator from './components/Simulator'

const sections = ['Overview', 'Simulator', 'Methodology', 'Research', 'Team']
function Logo() {
  return (
    <a className="brand" href="#overview">
      <img src="/mark.svg" alt="" width="36" height="36" />
      HC-EEP
    </a>
  )
}
function Header() {
  const [current, setCurrent] = useState('Overview')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const update = () => {
      const active = sections.filter(
        (s) =>
          document.getElementById(s.toLowerCase())!.getBoundingClientRect()
            .top <= 130,
      )
      setCurrent(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? 'Team'
          : (active.at(-1) ?? 'Overview'),
      )
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <header>
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <Logo />
        <nav id="navigation" className={open ? 'open' : ''}>
          {sections.map((s) => (
            <a
              key={s}
              aria-current={s === current ? 'location' : undefined}
              href={'#' + s.toLowerCase()}
            >
              {s}
            </a>
          ))}
        </nav>
        <a
          className="button github"
          href={repo}
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.7.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.5 4.8 18.5 5 18.5 5c.6 1.6.2 2.8.1 3.1.8.8 1.3 1.9 1.3 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.5c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z" />
          </svg>
          GitHub <ArrowUpRight size={16} />
        </a>
        <button
          className="icon menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="navigation"
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
const stats = [
  { icon: Radio, value: '100', label: 'Sensor nodes' },
  { icon: Scan, value: '100 × 100', unit: 'm', label: 'Network area' },
  {
    icon: BatteryCharging,
    value: '0.5',
    unit: 'J',
    label: 'Initial energy per node',
  },
  { icon: Repeat2, value: '3,000', label: 'Simulation rounds' },
]
function Overview() {
  return (
    <section id="overview">
      <div className="hero">
        <div className="wrap heroInner">
          <div className="intro">
            <div className="eyebrow">
              <span />
              Wireless Sensor Networks
            </div>
            <h1>
              Hybrid Cluster-Based
              <br />
              Energy Efficient Protocol
              <br />
              <em>with AI Scheduling</em>
            </h1>
            <p>
              A MATLAB research project exploring how intelligent clustering,
              fuzzy logic and multi-hop routing can extend the life of wireless
              sensor networks.
            </p>
            <div className="actions">
              <a href="#simulator" className="button primary">
                <Play size={18} fill="currentColor" />
                Launch simulator
              </a>
              <a
                href="/project-report.pdf"
                className="button"
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={19} />
                View report <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <Field />
        </div>
      </div>
      <div className="strip">
        <div className="wrap stats" aria-label="Default simulation parameters">
          {stats.map(({ icon: Icon, value, unit, label }) => (
            <div className="stat" key={label}>
              <Icon />
              <div>
                <strong>
                  {value}
                  {unit && <small> {unit}</small>}
                </strong>
                <span>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
function Method() {
  const [step, setStep] = useState(1)
  return (
    <section className="section" id="methodology">
      <div className="wrap split">
        <div>
          <div className="eyebrow">
            <span />
            Methodology
          </div>
          <h2>How HC-EEP works</h2>
          <p>
            Sending a packet over a long distance drains a sensor’s battery.
            HC-EEP shares that work across a network of cluster heads and
            decides when each sensor can rest.
          </p>
          <a className="inline" href={repo} target="_blank" rel="noreferrer">
            Explore the MATLAB source <ArrowUpRight />
          </a>
        </div>
        <div>
          {steps.map(([name, detail, file], i) => {
            const Icon = [
              Network,
              BrainCircuit,
              RadioTower,
              ChartNoAxesCombined,
            ][i]
            return (
              <div className="step" key={name}>
                <button
                  aria-expanded={i === step}
                  aria-controls={'step' + i}
                  onClick={() => setStep(step === i ? -1 : i)}
                >
                  <Icon />
                  {name}
                  <ChevronDown />
                </button>
                <div hidden={i !== step} id={'step' + i}>
                  <p>{detail}</p>
                  <a
                    className="inline mono"
                    target="_blank"
                    rel="noreferrer"
                    href={repo + '/blob/main/matlab/' + file}
                  >
                    <FileCode2 />
                    {file}
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
function Research() {
  return (
    <section className="section" id="research">
      <div className="wrap">
        <div className="eyebrow">
          <span />
          Research
        </div>
        <h2>From MATLAB to the field</h2>
        <div className="split evidence">
          <div>
            <h3>What the team reported</h3>
            <p>
              The team reported longer network lifetime, more residual energy,
              higher throughput and better packet delivery than LEACH in MATLAB.
              The original comparison plots appear on pages 35–37 of the report.
            </p>
            <p>
              The next step is to test physical sensors under the same radio
              conditions. Simulated reception probabilities alone cannot
              establish a delivery advantage in the field.
            </p>
          </div>
          <div className="files">
            {[
              ['Project report', '48 pages', '/project-report.pdf'],
              ['Presentation', 'Project slides', '/project-presentation.pdf'],
              [
                'MATLAB results',
                'Comparison plots',
                '/project-report.pdf#page=40',
              ],
            ].map(([title, note, url], i) => {
              const Icon = [FileText, Presentation, ChartNoAxesCombined][i]
              return (
                <a key={title} target="_blank" rel="noreferrer" href={url}>
                  <Icon />
                  <span>
                    {title}
                    <small>{note} · PDF</small>
                  </span>
                  <ArrowUpRight />
                </a>
              )
            })}
          </div>
        </div>
        <h3>Research foundations</h3>
        <p>
          Selected work from the project’s literature review and how it informed
          HC-EEP.
        </p>
        <div className="papers">
          {papers.map(([year, name, authors, info]) => (
            <details key={year}>
              <summary>
                <span className="mono">{year}</span>
                <b>{name}</b>
                <span>{authors}</span>
                <ChevronDown />
              </summary>
              <p>{info}</p>
            </details>
          ))}
        </div>
        <a
          className="inline"
          href="/project-report.pdf#page=45"
          target="_blank"
          rel="noreferrer"
        >
          Full bibliography <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}
function Team() {
  return (
    <section className="section" id="team">
      <div className="wrap split">
        <div>
          <div className="eyebrow">
            <span />
            Project team
          </div>
          <h2>B.Tech. final-year project</h2>
          <p>
            Computer Science and Engineering
            <br />
            Government College of Engineering, Keonjhar
            <br />
            Odisha, India · 2025–2026
          </p>
          <p>
            Supervised by <strong>Dr. Mukesh Bathre</strong>
          </p>
        </div>
        <ul>
          {team.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Overview />
        <Simulator />
        <Method />
        <Research />
        <Team />
      </main>
      <footer>
        <div className="wrap bar">
          <Logo />
          <a href="#overview">
            Back to top <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  )
}
