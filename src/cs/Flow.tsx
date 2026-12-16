/**
 * The core user flow, drawn as an SVG: the creator's path (top lane) and the visitor's path
 * (bottom lane), joined by the share link. Text is real SVG text so it stays sharp and selectable.
 */
type Node = { id: string; x: number; y: number; w: number; label: string; sub?: string; kind?: 'start' | 'step' | 'decision' | 'end' | 'error' }

const NODES: Node[] = [
  { id: 'open', x: 20, y: 40, w: 120, label: 'Open Nasij', sub: 'no sign-up', kind: 'start' },
  { id: 'saved', x: 180, y: 28, w: 120, label: 'Saved data?', kind: 'decision' },
  { id: 'edit', x: 340, y: 40, w: 140, label: 'Edit profile', sub: 'avatar · name · bio' },
  { id: 'links', x: 520, y: 40, w: 140, label: 'Add & order links', sub: 'drag · arrows · hide' },
  { id: 'theme', x: 700, y: 40, w: 120, label: 'Pick a theme', sub: '8 themes' },
  { id: 'publish', x: 860, y: 40, w: 120, label: 'Publish', sub: 'link · QR · share', kind: 'end' },
  { id: 'visit', x: 860, y: 230, w: 120, label: 'Visitor opens link', sub: 'chat · bio · QR scan', kind: 'start' },
  { id: 'valid', x: 690, y: 218, w: 130, label: 'Hash decodes?', kind: 'decision' },
  { id: 'page', x: 500, y: 230, w: 150, label: 'Public page', sub: 'validated links only', kind: 'end' },
  { id: 'broken', x: 690, y: 330, w: 130, label: 'Broken-link screen', sub: '→ create your own', kind: 'error' },
]
const H = 52
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]))
const right = (n: Node) => [n.x + n.w, n.y + (n.kind === 'decision' ? 38 : H / 2)] as const
const left = (n: Node) => [n.x, n.y + (n.kind === 'decision' ? 38 : H / 2)] as const
const bottom = (n: Node) => [n.x + n.w / 2, n.y + (n.kind === 'decision' ? 76 : H)] as const

const EDGES: { d: string; label?: [number, number, string]; dashed?: boolean; anchor?: 'start' | 'middle' }[] = [
  { d: `M${right(byId.open).join(' ')}H${byId.saved.x}` },
  { d: `M${right(byId.saved).join(' ')}H${byId.edit.x}`, label: [320, 56, 'yes'] },
  { d: `M${bottom(byId.saved).join(' ')}V128H410V${byId.edit.y + H}`, label: [300, 146, 'no → load demo'] },
  { d: `M${right(byId.edit).join(' ')}H${byId.links.x}` },
  { d: `M${right(byId.links).join(' ')}H${byId.theme.x}` },
  { d: `M${right(byId.theme).join(' ')}H${byId.publish.x}` },
  { d: `M${bottom(byId.publish).join(' ')}V${byId.visit.y}`, label: [928, 168, '#/p/<lz-string data>'], dashed: true },
  { d: `M${left(byId.visit).join(' ')}H${byId.valid.x + byId.valid.w}` },
  { d: `M${left(byId.valid).join(' ')}H${byId.page.x + byId.page.w}`, label: [668, 248, 'yes'] },
  { d: `M${bottom(byId.valid).join(' ')}V${byId.broken.y}`, label: [762, 316, 'no'] },
  { d: `M${byId.page.x + 75} ${byId.page.y}V${byId.links.y + H + 2}`, label: [583, 172, '“Create your own” → editor'], dashed: true, anchor: 'start' },
]

const FILL = { start: '#FFFCF7', step: '#FFFCF7', decision: '#F9F5EE', end: '#B4472F', error: '#FDECEA' }
const INK = { start: '#221A15', step: '#221A15', decision: '#221A15', end: '#FFF7F0', error: '#8A1C12' }

export function Flow() {
  return (
    <figure className="overflow-x-auto rounded-3xl bg-raised p-4 ring-1 ring-line md:p-6">
      <svg viewBox="0 0 1000 420" className="h-auto w-[900px] max-w-none md:w-full" role="img" aria-labelledby="flow-title flow-desc">
        <title id="flow-title">Nasij user flow</title>
        <desc id="flow-desc">
          Creator: open Nasij, restore saved data or load the demo, edit the profile, add and order links, pick a theme, publish. Visitor: opens the link; if the data decodes they see the public page,
          otherwise a broken-link screen that offers to create their own page.
        </desc>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#6B5F56" />
          </marker>
        </defs>
        <text x="20" y="20" className="fill-muted font-mono text-[11px] tracking-widest uppercase">
          Creator
        </text>
        <text x="20" y="214" className="fill-muted font-mono text-[11px] tracking-widest uppercase">
          Visitor
        </text>
        <line x1="20" x2="980" y1="196" y2="196" stroke="currentColor" className="text-line" strokeDasharray="2 6" />
        {EDGES.map((e, i) => (
          <g key={i}>
            <path d={e.d} fill="none" stroke="#6B5F56" strokeWidth="1.6" strokeDasharray={e.dashed ? '5 5' : undefined} markerEnd="url(#arr)" />
            {e.label && (
              <text x={e.label[0]} y={e.label[1]} className="fill-muted font-mono text-[10.5px]" textAnchor={e.anchor ?? 'middle'}>
                {e.label[2]}
              </text>
            )}
          </g>
        ))}
        {NODES.map((n) => {
          const k = n.kind ?? 'step'
          if (k === 'decision') {
            const cx = n.x + n.w / 2
            return (
              <g key={n.id}>
                <path d={`M${cx} ${n.y}L${n.x + n.w} ${n.y + 38}L${cx} ${n.y + 76}L${n.x} ${n.y + 38}z`} fill={FILL.decision} stroke="#221A15" strokeOpacity=".25" strokeWidth="1.5" />
                <text x={cx} y={n.y + 42} textAnchor="middle" className="text-[12px] font-semibold" fill={INK.decision}>
                  {n.label}
                </text>
              </g>
            )
          }
          return (
            <g key={n.id}>
              <rect x={n.x} y={n.y} width={n.w} height={H} rx={k === 'start' ? 26 : 12} fill={FILL[k]} stroke={k === 'end' ? 'none' : '#221A15'} strokeOpacity=".2" strokeWidth="1.5" />
              <text x={n.x + n.w / 2} y={n.y + (n.sub ? 22 : 31)} textAnchor="middle" className="text-[13px] font-bold" fill={INK[k]}>
                {n.label}
              </text>
              {n.sub && (
                <text x={n.x + n.w / 2} y={n.y + 39} textAnchor="middle" className="text-[10.5px]" fill={INK[k]} fillOpacity=".75">
                  {n.sub}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-3 text-sm text-muted md:hidden">Scroll sideways to see the whole flow.</figcaption>
    </figure>
  )
}
