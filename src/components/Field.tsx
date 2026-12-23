import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

function rng(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

// The opening illustration is a schematic, independent of the numerical experiment.
const heads = [
  [251, 203, 91, 49, 12],
  [600, 164, 88, 46, 11],
  [740, 281, 105, 66, 12],
  [451, 315, 100, 56, 13],
  [180, 371, 110, 61, 14],
  [608, 436, 116, 68, 13],
  [348, 485, 114, 62, 15],
]
const random = rng(19)
const groups = heads.map(([x, y, w, h, count]) => ({
  x,
  y,
  w,
  h,
  nodes: Array.from({ length: count }, (_, i) => {
    const angle = ((i + random() * 0.6) * 2 * Math.PI) / count
    const r = (i % 3 === 1 ? 0.52 : 0.83) + random() * 0.33
    return {
      dx: Math.cos(angle) * w * r,
      dy: Math.sin(angle) * h * r,
      size: 2 + random() * 1.65,
    }
  }),
}))
const routes = [
  'M180 371 Q162 236 251 203',
  'M251 203 Q320 85 436 173',
  'M600 164 Q508 90 436 173',
  'M740 281 Q725 153 600 164',
  'M451 315 Q401 218 436 173',
  'M608 436 Q560 316 451 315',
  'M348 485 Q359 344 451 315',
  'M180 371 Q295 265 451 315',
  'M608 436 Q753 399 740 281',
]

function Terrain() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = canvas.current!.getContext('2d')!
    const rand = rng(402)
    c.setTransform(2, 0, 0, 2, 0, 0)
    c.clearRect(0, 0, 860, 620)
    for (let i = 0; i < 600; i++) {
      c.fillStyle = 'rgba(123,209,255,' + rand() * 0.45 + ')'
      c.fillRect(rand() * 860, rand() * 550, rand() * 1.6, 1.2)
    }
    const hill = (
      x: number,
      y: number,
      px: number,
      py: number,
      w: number,
      h: number,
    ) => Math.exp(-(((x - px) / w) ** 2 + ((y - py) / h) ** 2))
    function project(u: number, v: number) {
      const x = 435 + (u - 435) * (0.72 + v / 950) + Math.sin(v / 112) * 50
      const elevation =
        108 * hill(x, v, 115, 159, 148, 107) +
        115 * hill(x, v, 747, 123, 155, 100) +
        59 * hill(x, v, 423, 276, 172, 107) +
        99 * hill(x, v, 19, 486, 193, 86) +
        106 * hill(x, v, 721, 502, 184, 87) +
        51 * hill(x, v, 330, 565, 174, 75) +
        10 * Math.sin(x / 42 + v / 46) * Math.cos(v / 46) +
        5 * Math.sin(x / 23 + v / 20)
      return [x, 123 + v * 0.92 - elevation, elevation]
    }
    // Perspective grid with a layer of bright sampled intersections along each ridge.
    for (let row = 0; row < 116; row++) {
      const v = row * 5.6
      for (let col = -47; col < 48; col++) {
        const u = 435 + col * 11
        const [x, y, z] = project(u, v)
        if (x < -18 || x > 880) continue
        const [x1, y1] = project(u + 11, v),
          [x2, y2] = project(u, v + 5.6)
        const a = Math.min(1, row / 18, Math.max(0, (610 - y) / 145))
        c.strokeStyle = 'rgba(36,148,196,' + (0.13 + z * 0.0016) * a + ')'
        c.lineWidth = 0.68
        c.beginPath()
        c.moveTo(x1, y1)
        c.lineTo(x, y)
        c.lineTo(x2, y2)
        c.stroke()
        c.fillStyle =
          'rgba(59,188,236,' + (0.17 + z * 0.0028 + rand() * 0.19) * a + ')'
        c.beginPath()
        c.arc(x, y, rand() * 0.65 + 0.37, 0, 7)
        c.fill()
      }
    }
  }, [])
  return <canvas ref={canvas} width="1720" height="1240" />
}

function Tower() {
  return (
    <g transform="translate(436 173)">
      <ellipse rx="108" ry="70" fill="url(#aura)" />
      {[69, 54, 39].map((r, i) => (
        <ellipse
          key={r}
          rx={r}
          ry={r * 0.39}
          fill="none"
          stroke="#72fff1"
          opacity={0.23 + 0.16 * i}
          strokeDasharray={i === 0 ? '3 5' : undefined}
        />
      ))}
      {[10, 5, 0].map((y, i) => (
        <path
          key={y}
          transform={'translate(0 ' + y + ')'}
          d="M-29 -6 0 -16 29 -6 29 5 0 16 -29 5Z"
          fill={i === 2 ? '#177c78' : '#093747'}
          stroke="#78ffeb"
          strokeWidth="1.4"
        />
      ))}
      <path
        d="M-12 2 0 -59 12 2M-8 -15h16L-4 -36h8L-8 -15 11 2H-11L8 -15"
        fill="none"
        stroke="#c2fff3"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cy="-61" r="47" fill="url(#aura)" />
      <circle cy="-61" r="5.5" fill="white" filter="url(#shine)" />
      {[14, 24, 34].map((r, i) => (
        <path
          key={r}
          d={`M${r * 0.73} ${-61 - r * 0.69}a${r} ${r} 0 0 1 0 ${r * 1.38}M${-r * 0.73} ${-61 - r * 0.69}a${r} ${r} 0 0 0 0 ${r * 1.38}`}
          fill="none"
          stroke="#80ffdf"
          strokeWidth={3 - i * 0.4}
          opacity={1 - i * 0.18}
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}

export default function Field() {
  const svg = useRef<SVGSVGElement>(null)
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const el = svg.current!
    const observer = new IntersectionObserver(([entry]) => {
      if (paused || !entry.isIntersecting) el.pauseAnimations()
      else el.unpauseAnimations()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [paused])
  return (
    <div className="field">
      <div className="drawing" aria-hidden="true">
        <Terrain />
        <svg ref={svg} viewBox="0 0 860 620">
          <defs>
            <radialGradient id="aura">
              <stop stopColor="#35ffce" stopOpacity=".53" />
              <stop offset="1" stopColor="#13e0d8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="light">
              <stop stopColor="#7acaff" stopOpacity=".78" />
              <stop offset="1" stopColor="#197eff" stopOpacity="0" />
            </radialGradient>
            <filter id="shine" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {routes.map((path, i) => (
            <g key={path}>
              <path
                d={path}
                fill="none"
                stroke="#30efcd"
                strokeWidth="1.4"
                strokeDasharray="5 5"
                opacity=".88"
              />
              <circle r="3" fill="#bbfff2" filter="url(#shine)">
                <animateMotion
                  path={path}
                  dur={2.3 + (i % 3) * 0.54 + 's'}
                  begin={-i * 0.73 + 's'}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}
          {groups.map(({ x, y, w, h, nodes }, i) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <ellipse
                rx={w * 1.2}
                ry={h * 1.2}
                stroke="#71d9ff"
                strokeOpacity=".3"
                strokeDasharray="2 5"
                fill="#1061b3"
                fillOpacity=".06"
              />
              {nodes.map(({ dx, dy, size }, j) => (
                <g key={j}>
                  <line
                    x2={dx}
                    y2={dy}
                    stroke="#73cbff"
                    strokeWidth="1.1"
                    opacity=".58"
                  />
                  <circle cx={dx} cy={dy} r={size * 4.4} fill="url(#light)" />
                  <circle cx={dx} cy={dy} r={size} fill="#caefff" />
                </g>
              ))}
              <circle r="42" fill="url(#aura)" />
              <ellipse
                rx="23"
                ry="12"
                stroke="#50ffdd"
                fill="#47ffdb"
                fillOpacity=".1"
                opacity=".78"
              />
              <ellipse rx="23" ry="12" stroke="#5fffd5" fill="none">
                <animate
                  attributeName="rx"
                  values="23;48"
                  dur="3.2s"
                  begin={-i * 0.64 + 's'}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="ry"
                  values="12;25"
                  dur="3.2s"
                  begin={-i * 0.64 + 's'}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values=".65;0"
                  dur="3.2s"
                  begin={-i * 0.64 + 's'}
                  repeatCount="indefinite"
                />
              </ellipse>
              <circle
                r="9"
                fill="#2cfcbe"
                filter="url(#shine)"
                stroke="#adfff1"
                strokeWidth="1.4"
              />
              <circle r="4" fill="#eefffb" />
            </g>
          ))}
          <Tower />
        </svg>
      </div>
      <div className="legend">
        <span>
          <i className="dot" />
          Sensor node
        </span>
        <span>
          <i className="dot head" />
          Cluster head
        </span>
        <span>
          <i className="link" />
          Data path
        </span>
        <button
          className="icon"
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </div>
  )
}
