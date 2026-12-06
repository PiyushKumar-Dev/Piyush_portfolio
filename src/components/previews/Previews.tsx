/**
 * Illustrated UI previews for project cards — built in CSS/SVG so the site ships with zero image weight.
 * Swap any of these for a real screenshot by setting `image` on the project in data/profile.ts.
 */
import type { ReactNode } from 'react'
import { Fingerprint, KeyRound, MapPin, Search, ShieldCheck, Star } from 'lucide-react'
import type { PreviewKind } from '../../data/profile'

function Chrome({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-ink-900 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]">
      <div className="flex shrink-0 items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
        <span className="size-2 rounded-full bg-white/10" />
        <span className="size-2 rounded-full bg-white/10" />
        <span className="size-2 rounded-full bg-white/10" />
        <span className="mx-auto rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[9px] text-faint">{url}</span>
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  )
}

const bar = (w: string, cls = 'bg-white/10') => <span className={`block h-1.5 rounded-full ${cls}`} style={{ width: w }} />

function Wanderlust() {
  const tones = [
    'from-[#2b3a2f] to-[#16201a]',
    'from-[#3a2f2b] to-[#1f1916]',
    'from-[#2b313a] to-[#161a20]',
    'from-[#36352a] to-[#1d1c15]',
    'from-[#2f2b3a] to-[#18161f]',
    'from-[#2a3636] to-[#151d1d]',
  ]
  return (
    <Chrome url="wanderlust / listings">
      <div className="flex items-center justify-between px-4 pt-3">
        <span className="font-mono text-[10px] font-semibold text-lime">wanderlust</span>
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[8px] text-faint">
          <Search size={8} /> Search destinations
        </span>
        <span className="size-4 rounded-full bg-white/10" />
      </div>
      <div className="grid grid-cols-3 gap-2.5 p-4">
        {tones.map((t, i) => (
          <div key={i} className="space-y-1.5">
            <div className={`relative aspect-[4/3] rounded-md bg-gradient-to-br ${t}`}>
              <svg viewBox="0 0 40 30" className="absolute inset-0 h-full w-full opacity-40" aria-hidden>
                <path d={i % 2 ? 'M0 24 L12 14 L20 20 L30 9 L40 18 L40 30 L0 30Z' : 'M0 22 L10 17 L22 23 L32 12 L40 16 L40 30 L0 30Z'} fill="rgba(255,255,255,0.12)" />
                <circle cx={i % 2 ? 31 : 9} cy="7" r="2.5" fill="rgba(255,255,255,0.18)" />
              </svg>
            </div>
            <div className="flex items-center justify-between">
              {bar('55%')}
              <span className="flex items-center gap-0.5 text-[7px] text-mute">
                <Star size={7} className="fill-current" /> {5 - (i % 2)}
              </span>
            </div>
            {bar('35%', 'bg-white/[0.06]')}
          </div>
        ))}
      </div>
    </Chrome>
  )
}

function Tracker() {
  return (
    <Chrome url="localhost:5000 · offline">
      <div className="absolute inset-0 bg-[#0f1311]">
        <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
          <defs>
            <pattern id="tiles" width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M64 0H0V64" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="320" height="200" fill="url(#tiles)" />
          {/* roads */}
          <path d="M-10 150 C 60 140, 90 90, 160 95 S 260 60, 330 70" stroke="rgba(255,255,255,0.10)" strokeWidth="7" fill="none" />
          <path d="M80 -10 C 90 60, 120 120, 110 210" stroke="rgba(255,255,255,0.07)" strokeWidth="5" fill="none" />
          <path d="M200 -10 L 230 210" stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="none" />
          <path d="M20 30 Q 60 50 40 90 T 70 180" stroke="rgba(52,211,153,0.10)" strokeWidth="10" fill="none" />
          {/* track */}
          <path
            d="M30 148 C 70 138, 95 96, 150 96 S 230 72, 262 74"
            stroke="#d4f56a"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
            opacity="0.9"
          />
          <circle cx="30" cy="148" r="3" fill="#d4f56a" opacity="0.5" />
          <circle cx="262" cy="74" r="11" fill="#d4f56a" opacity="0.15" />
          <circle cx="262" cy="74" r="4.5" fill="#d4f56a" />
        </svg>
        <div className="absolute left-3 top-3 flex flex-col overflow-hidden rounded-md border border-white/10 bg-ink-900/90 text-[10px] text-mute">
          <span className="px-1.5 py-0.5">+</span>
          <span className="border-t border-white/10 px-1.5 py-0.5">−</span>
        </div>
        <div className="absolute bottom-3 right-3 w-36 rounded-lg border border-white/10 bg-ink-900/90 p-2.5 font-mono text-[8px] leading-relaxed text-mute backdrop-blur">
          <p className="mb-1 flex items-center gap-1 text-lime">
            <MapPin size={8} /> VEHICLE-01
          </p>
          <p>lat&nbsp;&nbsp;12.9716</p>
          <p>lon&nbsp;&nbsp;77.5946</p>
          <p>alt&nbsp;&nbsp;920 m</p>
          <p className="text-faint">source: MBTiles</p>
        </div>
      </div>
    </Chrome>
  )
}

function GharKaKhana() {
  return (
    <Chrome url="gharkakhana / home">
      <div className="grid h-full grid-cols-[1.15fr_1fr] gap-3 p-4">
        <div className="flex flex-col justify-center">
          <span className="w-fit rounded-full border border-[#f59e0b]/30 px-2 py-0.5 text-[7px] text-[#fbbf24]">Home-cooked · near you</span>
          <span className="mt-2 block h-2.5 w-[85%] rounded bg-white/25" />
          <span className="mt-1.5 block h-2.5 w-[60%] rounded bg-white/25" />
          <span className="mt-2.5 block h-1.5 w-[90%] rounded bg-white/[0.08]" />
          <span className="mt-1 block h-1.5 w-[70%] rounded bg-white/[0.08]" />
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-full bg-[#f59e0b] px-2 py-0.5 text-[7px] font-medium text-ink-950">I'm a customer</span>
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[7px] text-mute">I'm a cook</span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          {[
            ['Weekly', 'Veg Basic'],
            ['Monthly', 'Veg Premium'],
          ].map(([k, plan], i) => (
            <div key={k} className={`flex-1 rounded-lg border p-2 ${i ? 'border-[#f59e0b]/40 bg-[#f59e0b]/[0.06]' : 'border-white/[0.08] bg-white/[0.02]'}`}>
              <p className="text-[7px] uppercase tracking-wider text-faint">{k}</p>
              <p className="mt-0.5 text-[9px] font-medium text-paper">{plan}</p>
              <span className="mt-1.5 block h-1 w-[70%] rounded bg-white/10" />
              <span className="mt-1 block h-1 w-[50%] rounded bg-white/10" />
            </div>
          ))}
        </div>
      </div>
      <span className="absolute bottom-3 right-3 grid size-6 place-items-center rounded-full bg-[#25d366]/90 text-[8px] font-bold text-white">W</span>
    </Chrome>
  )
}

function UAV() {
  // hazard map: 0 safe, 1 water, 2 grass, 3 glass
  const cells = [
    1, 1, 1, 0, 0, 0, 2, 2, 2, 2,
    1, 1, 0, 0, 0, 0, 0, 2, 2, 2,
    1, 0, 0, 0, 0, 0, 0, 0, 2, 2,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 2,
    0, 0, 3, 3, 0, 0, 0, 0, 0, 0,
    0, 0, 3, 3, 0, 0, 0, 0, 2, 2,
  ]
  const color = ['bg-lime/[0.10] border-lime/20', 'bg-sky-400/25 border-sky-300/20', 'bg-emerald/25 border-emerald/20', 'bg-white/25 border-white/30']
  return (
    <Chrome url="hazard-filter · random forest">
      <div className="absolute inset-0 grid grid-cols-[1fr_auto] gap-3 p-3">
        <div className="relative grid grid-cols-10 gap-[3px]">
          {cells.map((c, i) => (
            <span key={i} className={`rounded-[3px] border ${color[c]}`} />
          ))}
          {/* landing target on the safe region */}
          <span className="pointer-events-none absolute left-[50%] top-[50%] grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-lime/80">
            <span className="size-2 rounded-full bg-lime" />
          </span>
        </div>
        <div className="flex w-20 flex-col justify-center gap-1.5 font-mono text-[7.5px] text-mute">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-sky-400/50" /> water</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-emerald/50" /> grass</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-white/40" /> glass</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-lime/40" /> safe</span>
          <span className="mt-2 border-t border-white/10 pt-2 text-lime">→ landing site</span>
          <span className="text-faint">RGB + depth</span>
        </div>
      </div>
    </Chrome>
  )
}

function Auth() {
  return (
    <Chrome url="auth / sign-in">
      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_30%,rgba(212,245,106,0.06),transparent_60%)]">
        <div className="w-[62%] max-w-[220px] rounded-xl border border-white/10 bg-ink-850 p-4 text-center">
          <span className="mx-auto grid size-8 place-items-center rounded-full border border-lime/30 text-lime">
            <Fingerprint size={15} />
          </span>
          <p className="mt-2 text-[10px] font-medium text-paper">Sign in with a passkey</p>
          <p className="mt-0.5 text-[7.5px] text-faint">WebAuthn · no password</p>
          <div className="mt-3 flex justify-center gap-1">
            {['4', '8', '1', '', '', ''].map((d, i) => (
              <span
                key={i}
                className={`grid h-5 w-4 place-items-center rounded border font-mono text-[8px] ${
                  d ? 'border-white/15 text-paper' : i === 3 ? 'border-lime/60' : 'border-white/10'
                }`}
              >
                {d}
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-[7px] text-faint">or enter TOTP code</p>
          <div className="mt-3 flex items-center justify-center gap-2 text-[7px] text-mute">
            <span className="inline-flex items-center gap-1">
              <KeyRound size={8} /> JWT refresh
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={8} className="text-emerald" /> risk: low
            </span>
          </div>
        </div>
      </div>
    </Chrome>
  )
}

function GivePost() {
  return (
    <Chrome url="givepost / posts">
      <div className="space-y-2 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold text-paper">Posts</span>
          <span className="rounded-full bg-lime px-2 py-0.5 text-[8px] font-medium text-ink-950">+ New post</span>
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
            <span className="size-5 shrink-0 rounded-full bg-white/10" />
            <div className="flex-1 space-y-1.5">
              {bar(['40%', '30%', '45%'][i], 'bg-white/20')}
              {bar('90%', 'bg-white/[0.07]')}
              {bar(['70%', '55%', '80%'][i], 'bg-white/[0.07]')}
            </div>
            <div className="flex gap-1 self-start text-[7px] text-faint">
              <span className="rounded border border-white/10 px-1">edit</span>
              <span className="rounded border border-white/10 px-1">delete</span>
            </div>
          </div>
        ))}
      </div>
    </Chrome>
  )
}

const MAP: Record<PreviewKind, () => ReactNode> = {
  wanderlust: Wanderlust,
  tracker: Tracker,
  gharkakhana: GharKaKhana,
  uav: UAV,
  auth: Auth,
  givepost: GivePost,
}

export function ProjectPreview({ kind }: { kind: PreviewKind }) {
  const C = MAP[kind]
  return <C />
}
