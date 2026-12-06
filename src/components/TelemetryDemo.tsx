/**
 * Live re-enactment of the ISRO ground-tracker pipeline, modelled on the real repo:
 * TelemetrySimulator → PacketCleaner → PacketValidator → CoordinateConverter → /telemetry → Leaflet.
 * Packet format matches the simulator ($HHMMSS + DDMMmmmN + DDDMMmmmE + altitude).
 * Data here is simulated in the browser and sped up.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { ArrowRight, Check, Database, Map as MapIcon, Radio, ShieldCheck, Sparkles, Server, X } from 'lucide-react'

type Packet = {
  id: number
  raw: string
  time: string
  ok: boolean
  reason?: string
  lat?: number
  lon?: number
  alt: number
}

const STAGES = [
  { key: 'sim', label: 'Telemetry feed', sub: 'every 10 s', Icon: Radio },
  { key: 'clean', label: 'PacketCleaner', sub: 'slice fields', Icon: Sparkles },
  { key: 'valid', label: 'PacketValidator', sub: 'reject malformed', Icon: ShieldCheck },
  { key: 'conv', label: 'CoordinateConverter', sub: 'DDMM → decimal', Icon: ArrowRight },
  { key: 'api', label: 'Flask /telemetry', sub: 'JSON', Icon: Server },
  { key: 'map', label: 'Leaflet map', sub: 'offline tiles', Icon: MapIcon },
] as const

const pad = (n: number, w: number) => String(Math.round(n)).padStart(w, '0')
const toDec = (degMin: string, degDigits: number) =>
  +(+degMin.slice(0, degDigits) + +degMin.slice(degDigits) / 1000 / 60).toFixed(6)

function makeGenerator() {
  // start near the real repo's initial marker (12.966883, 77.700300)
  let lat = 1258013 // DD MM.mmm  -> 12° 58.013'
  let lon = 7742018 // DDD MM.mmm -> 77° 42.018'
  let t = 10 * 3600 + 30 * 60
  let alt = 920
  let id = 0
  let heading = 0.4
  return (): Packet => {
    id++
    heading += (Math.random() - 0.5) * 0.5
    lat += Math.round(Math.cos(heading) * 22)
    lon += Math.round(Math.sin(heading) * 30)
    alt = Math.max(880, Math.min(960, alt + Math.round((Math.random() - 0.5) * 4)))
    t += 10
    const hh = pad(Math.floor(t / 3600) % 24, 2)
    const mm = pad(Math.floor(t / 60) % 60, 2)
    const ss = pad(t % 60, 2)
    let latStr = pad(lat, 7)
    let reason: string | undefined
    // every 5th packet is corrupted to show validation
    if (id % 5 === 0) {
      latStr = latStr.slice(0, 3) + 'O' + latStr.slice(4)
      reason = 'Invalid Latitude'
    }
    const lonStr = pad(lon, 8)
    const raw = `$${hh}${mm}${ss}${latStr}N${lonStr}E${pad(alt, 3)}.`
    const ok = !reason
    return {
      id,
      raw,
      time: `${hh}:${mm}:${ss}`,
      ok,
      reason,
      alt,
      lat: ok ? toDec(latStr, 2) : undefined,
      lon: ok ? toDec(lonStr, 3) : undefined,
    }
  }
}

export function TelemetryDemo() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const gen = useMemo(makeGenerator, [])
  const [log, setLog] = useState<Packet[]>(() => Array.from({ length: 6 }, () => gen()).reverse())
  const [stage, setStage] = useState(STAGES.length - 1)
  const [failedAt, setFailedAt] = useState<number | null>(null)

  useEffect(() => {
    if (reduce || !inView) return
    let s = 0
    let current: Packet | null = null
    const iv = window.setInterval(() => {
      if (s === 0) {
        current = gen()
        setFailedAt(null)
      }
      setStage(s)
      if (current && !current.ok && s === 2) {
        setFailedAt(2)
        const p = current
        setLog((l) => [p, ...l].slice(0, 24))
        s = 0
        return
      }
      if (s === STAGES.length - 1 && current) {
        const p = current
        setLog((l) => [p, ...l].slice(0, 24))
        s = 0
        return
      }
      s++
    }, 380)
    return () => window.clearInterval(iv)
  }, [reduce, inView, gen])

  const accepted = log.filter((p) => p.ok)
  const last = accepted[0]
  const rejected = log.filter((p) => !p.ok).length

  return (
    <div ref={ref} className="space-y-4">
      {/* Pipeline */}
      <div className="rounded-2xl border border-white/[0.07] bg-black/30 p-3 sm:p-4">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:items-stretch" aria-label="Data pipeline">
          {STAGES.map((st, i) => {
            const active = stage === i
            const failed = failedAt === i
            return (
              <li key={st.key} className="flex items-center gap-2 lg:flex-1">
                <div
                  className={`flex-1 rounded-xl border px-3 py-3 transition-[border-color,background-color,box-shadow] duration-300 ${
                    failed
                      ? 'border-red-400/50 bg-red-400/[0.07]'
                      : active
                        ? 'border-lime/50 bg-lime/[0.06] shadow-[0_0_24px_-6px_rgba(212,245,106,0.45)]'
                        : 'border-white/[0.07] bg-white/[0.02]'
                  }`}
                >
                  <st.Icon size={14} className={failed ? 'text-red-400' : active ? 'text-lime' : 'text-faint'} aria-hidden />
                  <p className="mt-2 font-mono text-[11px] text-paper/90">{st.label}</p>
                  <p className="font-mono text-[10px] text-faint">{failed ? '400 · rejected' : st.sub}</p>
                </div>
                {i < STAGES.length - 1 && (
                  <span aria-hidden className={`hidden h-px w-3 shrink-0 lg:block ${stage > i ? 'bg-lime/60' : 'bg-white/15'}`} />
                )}
              </li>
            )
          })}
        </ol>
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-dashed border-white/[0.07] pt-3 font-mono text-[10.5px] text-faint">
          <Database size={12} className="text-emerald" aria-hidden />
          MBTiles (SQLite)
          <ArrowRight size={11} aria-hidden />
          GET /tile/&lt;z&gt;/&lt;x&gt;/&lt;y&gt;
          <span className="text-white/20">·</span>
          XYZ → TMS row flip
          <ArrowRight size={11} aria-hidden />
          Leaflet tile layer
          <span className="lg:ml-auto">· no internet required</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Console */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#09090b] lg:col-span-7">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5 font-mono text-[11px] text-faint">
            <span className="flex items-center gap-2">
              <span className="relative flex size-2">
                {!reduce && <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-lime" />}
                <span className="relative inline-flex size-2 rounded-full bg-lime" />
              </span>
              telemetry.log
            </span>
            <span>
              <span className="text-lime">{accepted.length}</span> ok · <span className="text-red-400">{rejected}</span> rejected
            </span>
          </div>
          <ul className="h-[264px] overflow-hidden px-4 py-3 font-mono text-[11px] leading-[1.55]" aria-live="off">
            {log.slice(0, 9).map((p, i) => (
              <li
                key={p.id}
                className={`grid grid-cols-[4.2rem_1fr] gap-x-3 py-1 transition-opacity duration-500 sm:grid-cols-[4.2rem_minmax(0,1fr)_auto] ${
                  i === 0 ? 'opacity-100' : 'opacity-70'
                }`}
              >
                <span className="text-faint">{p.time}</span>
                <span className="truncate text-paper/80">
                  {p.ok ? (
                    p.raw
                  ) : (
                    <>
                      {p.raw.slice(0, 10)}
                      <span className="rounded-sm bg-red-400/20 text-red-300">{p.raw[10]}</span>
                      {p.raw.slice(11)}
                    </>
                  )}
                </span>
                <span className={`col-start-2 sm:col-start-auto ${p.ok ? 'text-lime/90' : 'text-red-400'}`}>
                  {p.ok ? (
                    <span className="inline-flex items-center gap-1">
                      <Check size={11} aria-hidden /> {p.lat?.toFixed(5)}, {p.lon?.toFixed(5)}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <X size={11} aria-hidden /> {p.reason}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Map */}
        <div className="relative h-[310px] overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d110f] lg:col-span-5 lg:h-auto">
          <TrackMap points={accepted.slice(0, 18).map((p) => [p.lat!, p.lon!] as [number, number]).reverse()} animate={!reduce} />
          <div className="absolute left-3 top-3 flex flex-col overflow-hidden rounded-md border border-white/10 bg-ink-900/90 font-mono text-[11px] text-mute">
            <span className="px-2 py-0.5">+</span>
            <span className="border-t border-white/10 px-2 py-0.5">−</span>
          </div>
          <span className="absolute right-3 top-3 rounded-md border border-white/10 bg-ink-900/90 px-2 py-1 font-mono text-[10px] text-faint">
            offline · z10–19
          </span>
          {last && (
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-ink-900/90 px-3 py-2 font-mono text-[10.5px] text-mute backdrop-blur">
              <span className="text-lime">● vehicle</span>
              <span className="truncate">
                {last.lat?.toFixed(6)}, {last.lon?.toFixed(6)}
              </span>
              <span className="text-faint">{last.alt} m</span>
            </div>
          )}
        </div>
      </div>
      <p className="font-mono text-[10.5px] text-faint">
        Simulated in your browser using the project's packet format, sped up. Every 5th packet is corrupted to show validation.
      </p>
    </div>
  )
}

function TrackMap({ points, animate }: { points: [number, number][]; animate: boolean }) {
  const W = 400
  const H = 300
  const path = useMemo(() => {
    if (points.length < 1) return { d: '', head: null as null | [number, number] }
    const lats = points.map((p) => p[0])
    const lons = points.map((p) => p[1])
    const cLat = (Math.min(...lats) + Math.max(...lats)) / 2
    const cLon = (Math.min(...lons) + Math.max(...lons)) / 2
    const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lons) - Math.min(...lons), 0.002) * 1.6
    const xy = points.map(([la, lo]) => [W / 2 + ((lo - cLon) / span) * W * 0.8, H / 2 - ((la - cLat) / span) * H * 0.8] as [number, number])
    return { d: xy.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' '), head: xy[xy.length - 1] }
  }, [points])

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-label="Vehicle trajectory on offline map">
      <defs>
        <pattern id="tile-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M80 0H0V80" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#tile-grid)" />
      <path d="M-20 230 C 80 210, 140 140, 220 150 S 340 90, 430 100" stroke="rgba(255,255,255,0.08)" strokeWidth="9" fill="none" />
      <path d="M120 -10 C 130 80, 170 170, 150 320" stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
      <path d="M300 -10 L 330 320" stroke="rgba(255,255,255,0.05)" strokeWidth="5" fill="none" />
      <path d="M20 40 Q 80 70 50 130 T 90 300" stroke="rgba(52,211,153,0.08)" strokeWidth="14" fill="none" />
      <circle cx="330" cy="230" r="28" fill="rgba(52,211,153,0.05)" />
      <path d={path.d} stroke="#d4f56a" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity="0.9" />
      {path.head && (
        <g transform={`translate(${path.head[0]} ${path.head[1]})`}>
          {animate && (
            <circle r="6" fill="#d4f56a" opacity="0.35">
              <animate attributeName="r" values="6;18;6" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.35;0;0.35" dur="2s" repeatCount="indefinite" />
            </circle>
          )}
          <circle r="5.5" fill="#d4f56a" stroke="#0d110f" strokeWidth="2" />
        </g>
      )}
    </svg>
  )
}
