import { createContext, useContext, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Glyph } from './icons'
import { THEMES } from './themes'
import type { SocialId, ThemeId } from './types'

/**
 * Every screen is written once with these primitives. In "wire" mode they render as
 * low-fidelity blocks (grey bars, dashed boxes, mono labels); in "final" mode as the shipped UI.
 */
export type Mode = 'wire' | 'final'
const ModeCtx = createContext<Mode>('final')
const useMode = () => useContext(ModeCtx)

const UI = { bg: '#F3EDE3', surface: '#FFFCF7', raised: '#F9F5EE', ink: '#221A15', muted: '#6B5F56', line: 'rgba(34,26,21,.11)', primary: '#B4472F', on: '#FFF7F0' }
const W = { ink: '#3B3B3B', fill: '#E6E6E6', fill2: '#F2F2F2', line: '#9A9A9A' }

function T({ children, w = '70%', h = 8, style, className = '' }: { children: ReactNode; w?: string | number; h?: number; style?: CSSProperties; className?: string }) {
  if (useMode() === 'wire') return <span aria-hidden className={`block rounded-sm ${className}`} style={{ width: w, height: h, background: W.fill, ...(style?.marginInline ? { marginInline: style.marginInline } : {}) }} />
  return (
    <span className={`block ${className}`} style={style}>
      {children}
    </span>
  )
}

function Box({ children, style, className = '', wire }: { children?: ReactNode; style?: CSSProperties; className?: string; wire?: CSSProperties }) {
  const mode = useMode()
  const s: CSSProperties = mode === 'wire' ? { border: `1.5px dashed ${W.line}`, borderRadius: 10, background: 'transparent', ...wire } : style ?? {}
  return (
    <div className={className} style={s}>
      {children}
    </div>
  )
}

function Btn({ children, primary, style, className = '' }: { children: ReactNode; primary?: boolean; style?: CSSProperties; className?: string }) {
  if (useMode() === 'wire')
    return (
      <span className={`inline-flex items-center justify-center rounded-md px-2 font-mono text-[8px] whitespace-nowrap uppercase ${className}`} style={{ height: 22, border: `1.5px solid ${W.ink}`, color: W.ink, background: primary ? W.fill : 'transparent' }}>
        {children}
      </span>
    )
  return (
    <span className={`inline-flex items-center justify-center gap-1 rounded-[10px] px-2 text-[9.5px] font-semibold whitespace-nowrap ${className}`} style={{ height: 26, background: primary ? UI.primary : UI.surface, color: primary ? UI.on : UI.ink, boxShadow: primary ? 'none' : `inset 0 0 0 1px ${UI.line}`, ...style }}>
      {children}
    </span>
  )
}

function Avatar({ size = 44, theme = 'sable' as ThemeId, label = 'LH' }) {
  if (useMode() === 'wire')
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className="shrink-0">
        <circle cx="20" cy="20" r="18.5" fill="none" stroke={W.line} strokeWidth="1.5" />
        <path d="M8 8l24 24M32 8L8 32" stroke={W.line} strokeWidth="1" />
      </svg>
    )
  const th = THEMES[theme]
  return (
    <span className="grid shrink-0 place-items-center rounded-full font-bold" style={{ width: size, height: size, background: th.avatarBg, color: th.avatarText, boxShadow: `0 0 0 3px ${th.ring}`, fontSize: size * 0.36, fontFamily: th.nameFont }}>
      {label}
    </span>
  )
}

function Input({ children, mono, error }: { children: ReactNode; mono?: boolean; error?: boolean }) {
  if (useMode() === 'wire') return <span className="flex h-[22px] items-center rounded-md px-1.5" style={{ border: `1.5px solid ${error ? '#555' : W.line}` }}><span className="block h-1.5 w-1/2 rounded-sm" style={{ background: W.fill }} /></span>
  return (
    <span className={`flex h-[24px] min-w-0 items-center rounded-[8px] px-2 text-[9px] ${mono ? 'font-mono text-[8px]' : ''}`} style={{ background: UI.surface, boxShadow: `inset 0 0 0 1px ${error ? '#DC2626' : UI.line}`, color: UI.ink }}>
      <span className="min-w-0 truncate">{children}</span>
    </span>
  )
}

function Label({ children }: { children: ReactNode }) {
  if (useMode() === 'wire') return <span aria-hidden className="mb-1 block h-1 w-8 rounded-sm" style={{ background: W.fill }} />
  return <span className="mb-0.5 block text-[8px] font-medium" style={{ color: UI.muted }}>{children}</span>
}

function Card({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <Box className="p-2.5" style={{ background: UI.surface, borderRadius: 14, boxShadow: `inset 0 0 0 1px ${UI.line}` }}>
      <div className="mb-2 flex items-center justify-between">
        <T w="35%" h={7} className="text-[10px] font-semibold">
          {title}
        </T>
        {aside}
      </div>
      {children}
    </Box>
  )
}

function Chrome({ tab, children }: { tab?: 'edit' | 'preview'; children: ReactNode }) {
  const mode = useMode()
  return (
    <div className="flex h-full flex-col" style={{ background: mode === 'wire' ? '#FFFFFF' : UI.bg, color: UI.ink, fontFamily: '"Bricolage Grotesque", system-ui, sans-serif' }}>
      <div className="flex items-center gap-1.5 px-3 pt-8 pb-2" style={{ borderBottom: `1px solid ${mode === 'wire' ? W.fill : UI.line}` }}>
        {mode === 'wire' ? <span className="h-5 w-5 rounded-md" style={{ background: W.fill }} /> : <Logo />}
        <T w={34} h={7} className="text-[11px] font-extrabold">
          Nasij
        </T>
        <span className="ms-auto" />
        <Btn primary>{mode === 'wire' ? 'Publish' : '↑ Publish'}</Btn>
      </div>
      {tab && (
        <div className="mx-3 mt-2 grid grid-cols-2 gap-0.5 rounded-lg p-0.5" style={{ background: mode === 'wire' ? W.fill2 : 'rgba(34,26,21,.05)' }}>
          {(['edit', 'preview'] as const).map((k) => (
            <span key={k} className="rounded-md py-1 text-center text-[9px] font-medium capitalize" style={tab === k ? { background: mode === 'wire' ? '#fff' : UI.surface, boxShadow: '0 1px 2px rgba(0,0,0,.08)' } : { color: UI.muted }}>
              {mode === 'wire' ? <span className="mx-auto block h-1.5 w-8 rounded-sm" style={{ background: tab === k ? W.ink : W.fill }} /> : k}
            </span>
          ))}
        </div>
      )}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  )
}

export function Logo({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden>
      <rect width="40" height="40" rx="12" fill="#C8553D" />
      <path d="M11 13h18M11 20h18M11 27h18" stroke="#FFF7F0" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M16 9v22M24 9v22" stroke="#2A211B" strokeOpacity=".35" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

function LinkRow({ emoji, title, url, off, drag, error }: { emoji: string; title: string; url: string; off?: boolean; drag?: boolean; error?: boolean }) {
  const mode = useMode()
  return (
    <Box
      className="flex gap-1.5 p-1.5"
      style={{ background: UI.raised, borderRadius: 12, boxShadow: drag ? '0 14px 28px -14px rgba(0,0,0,.45), inset 0 0 0 1px rgba(34,26,21,.11)' : `inset 0 0 0 1px ${UI.line}`, opacity: off ? 0.55 : 1, transform: drag ? 'scale(1.03) rotate(-1deg)' : undefined, position: 'relative', zIndex: drag ? 2 : undefined }}
      wire={{ transform: drag ? 'translateX(6px)' : undefined, borderStyle: drag ? 'solid' : 'dashed' }}
    >
      <span className="grid w-3 place-items-center font-mono text-[9px]" style={{ color: mode === 'wire' ? W.line : UI.muted }}>
        ⋮⋮
      </span>
      <div className="grid min-w-0 flex-1 gap-1">
        <div className="flex gap-1">
          <span className="w-6 shrink-0">
            <Input>{emoji}</Input>
          </span>
          <span className="min-w-0 flex-1">
            <Input>{title}</Input>
          </span>
        </div>
        <Input mono error={error}>
          {url}
        </Input>
        {error && (
          <T w="80%" h={5} className="text-[7.5px]" style={{ color: '#B91C1C' }}>
            This doesn’t look like a web address.
          </T>
        )}
      </div>
      <div className="flex flex-col items-center justify-between">
        {mode === 'wire' ? (
          <span className="h-3 w-5 rounded-full" style={{ border: `1.5px solid ${W.line}` }} />
        ) : (
          <span className="relative h-3 w-5 rounded-full" style={{ background: off ? 'rgba(34,26,21,.2)' : UI.primary }}>
            <span className="absolute top-0.5 h-2 w-2 rounded-full bg-white" style={{ left: off ? 2 : 10 }} />
          </span>
        )}
        <span className="text-[8px]" style={{ color: UI.muted }}>
          {mode === 'wire' ? '×' : '🗑'}
        </span>
      </div>
    </Box>
  )
}

function PublicPage({ theme, compact }: { theme: ThemeId; compact?: boolean }) {
  const mode = useMode()
  const th = THEMES[theme]
  const links: [string, string][] = [
    ['🎨', 'Portfolio — illustrations 2026'],
    ['🏺', 'Boutique céramique'],
    ['✉️', 'Commandes & collaborations'],
    ['📖', 'Zine n°4'],
  ]
  const socials: SocialId[] = ['instagram', 'behance', 'tiktok', 'email']
  return (
    <div className="flex h-full flex-col items-center px-4 text-center" style={{ background: mode === 'wire' ? '#fff' : th.bg, color: th.text, fontFamily: th.font, paddingTop: compact ? 18 : 40 }}>
      <Avatar size={compact ? 48 : 58} theme={theme} />
      <T w="50%" h={10} className="mt-2.5 text-[16px] leading-tight" style={{ fontFamily: th.nameFont, fontWeight: th.nameWeight, marginInline: 'auto' }}>
        Lina Haddad
      </T>
      <T w="30%" h={5} className="mt-1 text-[8.5px]" style={{ color: th.muted, marginInline: 'auto' }}>
        ⌖ Oran, Algérie
      </T>
      <div className="mt-2 w-full space-y-1">
        <T w="90%" h={5} className="text-[8.5px] leading-snug" style={{ color: th.muted, marginInline: 'auto' }}>
          Illustratrice & céramiste à Oran. Commandes ouvertes pour le printemps.
        </T>
        {mode === 'wire' && <T w="60%" h={5} style={{ marginInline: 'auto' }}>{''}</T>}
      </div>
      <div className="mt-3 flex gap-1.5">
        {socials.map((s) =>
          mode === 'wire' ? (
            <span key={s} className="h-6 w-6 rounded-full" style={{ border: `1.5px solid ${W.line}` }} />
          ) : (
            <span key={s} className="grid h-6 w-6 place-items-center rounded-full" style={th.chip}>
              <Glyph kind={s} className="h-3 w-3" />
            </span>
          ),
        )}
      </div>
      <div className="mt-3.5 w-full space-y-1.5">
        {links.map(([e, t]) =>
          mode === 'wire' ? (
            <span key={t} className="flex h-8 items-center justify-center rounded-md" style={{ border: `1.5px solid ${W.ink}` }}>
              <span className="block h-1.5 w-1/2 rounded-sm" style={{ background: W.fill }} />
            </span>
          ) : (
            <span key={t} className="relative flex h-8 items-center justify-center px-7 text-[9.5px] font-semibold" style={{ ...th.button, boxShadow: th.button.boxShadow ? String(th.button.boxShadow).replace(/5px 5px/, '3px 3px') : undefined, borderWidth: th.button.border ? (String(th.button.border).startsWith('3px') ? 2 : 1) : undefined }}>
              <span className="absolute left-2 text-[11px]">{e}</span>
              {t}
            </span>
          ),
        )}
      </div>
      <T w="35%" h={4} className="mt-auto pb-3 text-[7.5px]" style={{ color: th.muted, marginInline: 'auto' }}>
        Made with Nasij · Create your own
      </T>
    </div>
  )
}

/* ------------------------------------------------------------------ screens */

function ScreenProfile() {
  return (
    <Chrome tab="edit">
      <div className="space-y-2 p-3">
        <T w="45%" h={11} className="text-[17px] leading-none font-extrabold tracking-tight">
          Your page
        </T>
        <Card title="Profile">
          <div className="flex items-center gap-2">
            <Avatar />
            <div className="flex-1">
              <div className="inline-flex gap-0.5 rounded-md p-0.5 text-[8px]" style={{ background: 'rgba(34,26,21,.05)' }}>
                {['Initials', 'Emoji', 'Photo'].map((k, i) => (
                  <span key={k} className="rounded px-1.5 py-0.5" style={i === 0 ? { background: UI.surface, boxShadow: '0 1px 2px rgba(0,0,0,.08)' } : { color: UI.muted }}>
                    <T w={18} h={4}>
                      {k}
                    </T>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-2 grid gap-1.5">
            <div>
              <Label>Name</Label>
              <Input>Lina Haddad</Input>
            </div>
            <div>
              <Label>Location (optional)</Label>
              <Input>Oran, Algérie</Input>
            </div>
            <div>
              <Label>Bio</Label>
              <Box className="h-14 rounded-[8px] p-1.5 text-[8.5px] leading-snug" style={{ background: UI.surface, boxShadow: `inset 0 0 0 1px ${UI.line}`, borderRadius: 8 }} wire={{ borderStyle: 'solid', height: 56 }}>
                <T w="90%" h={5}>
                  Illustratrice & céramiste à Oran. Je dessine la Méditerranée et je la cuis à 1 250 °C.
                </T>
              </Box>
              <T w={24} h={4} className="mt-0.5 text-right text-[7px]" style={{ color: UI.muted, marginInline: 'auto 0' }}>
                124 / 160
              </T>
            </div>
          </div>
        </Card>
      </div>
    </Chrome>
  )
}

function ScreenLinks() {
  return (
    <Chrome tab="edit">
      <div className="space-y-2 p-3">
        <Card title="Links · 5 live" aside={<Btn>+ Add link</Btn>}>
          <div className="space-y-1.5">
            <LinkRow emoji="🏺" title="Boutique céramique" url="example.com/lina/shop" />
            <LinkRow emoji="🎨" title="Portfolio — illustrations 2026" url="example.com/lina/portfolio" drag />
            <LinkRow emoji="✉️" title="Commandes & collaborations" url="example.com/lina/commissions" />
            <LinkRow emoji="🔒" title="Ancienne boutique (fermée)" url="example.com/lina/old-shop" off />
            <LinkRow emoji="🌐" title="Mon site" url="javascript:alert(1)" error />
          </div>
        </Card>
      </div>
    </Chrome>
  )
}

function ScreenSocial() {
  const rows: [SocialId, string, string][] = [
    ['instagram', 'Instagram', 'instagram.com/example'],
    ['behance', 'Behance', 'behance.net/example'],
    ['tiktok', 'TikTok', 'tiktok.com/@example'],
    ['email', 'Email', 'lina@example.com'],
  ]
  const mode = useMode()
  return (
    <Chrome tab="edit">
      <div className="space-y-2 p-3">
        <Card title="Social icons" aside={<Btn>+ Add icon</Btn>}>
          <div className="space-y-1.5">
            {rows.map(([k, l, u]) => (
              <div key={k} className="flex items-center gap-1.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md" style={{ background: mode === 'wire' ? W.fill2 : 'rgba(34,26,21,.05)' }}>
                  {mode === 'wire' ? <span className="h-2.5 w-2.5 rounded-sm" style={{ background: W.fill }} /> : <Glyph kind={k} className="h-3.5 w-3.5" />}
                </span>
                <span className="w-16 shrink-0">
                  <Input>{l} ▾</Input>
                </span>
                <span className="min-w-0 flex-1">
                  <Input mono>{u}</Input>
                </span>
              </div>
            ))}
          </div>
          <T w="80%" h={4} className="mt-2 text-[7.5px]" style={{ color: UI.muted }}>
            Icons are generic glyphs, labelled with each network’s name.
          </T>
        </Card>
        <Box className="rounded-[14px] p-2.5 text-[8.5px]" style={{ background: 'rgba(180,71,47,.1)', borderRadius: 14 }}>
          <T w="85%" h={5}>
            <b>Ready?</b> Publishing creates a link (and QR code) that carries your whole page.
          </T>
          <Btn primary className="mt-1.5">
            Publish
          </Btn>
        </Box>
      </div>
    </Chrome>
  )
}

function ScreenThemes() {
  const mode = useMode()
  const ids: ThemeId[] = ['sable', 'nuit', 'menthe', 'grenade', 'brutal', 'aurore', 'papier', 'zellige']
  return (
    <Chrome tab="edit">
      <div className="p-3">
        <Card title="Theme">
          <div className="grid grid-cols-2 gap-2">
            {ids.map((id) => {
              const th = THEMES[id]
              const active = id === 'zellige'
              return (
                <div key={id}>
                  {mode === 'wire' ? (
                    <span className="block h-[62px] rounded-lg p-1.5" style={{ border: `${active ? 2.5 : 1.5}px solid ${active ? W.ink : W.line}` }}>
                      <span className="mx-auto block h-3.5 w-3.5 rounded-full" style={{ border: `1.5px solid ${W.line}` }} />
                      <span className="mt-1.5 block h-2.5 rounded-sm" style={{ border: `1px solid ${W.line}` }} />
                      <span className="mt-1 block h-2.5 rounded-sm" style={{ border: `1px solid ${W.line}` }} />
                    </span>
                  ) : (
                    <span className="block h-[62px] rounded-lg p-1.5" style={{ background: th.bg, boxShadow: active ? `0 0 0 2px ${UI.surface}, 0 0 0 4px ${UI.primary}` : `inset 0 0 0 1px ${UI.line}` }}>
                      <span className="mx-auto block h-3.5 w-3.5 rounded-full" style={{ background: th.avatarBg }} />
                      <span className="mt-1.5 block h-2.5" style={{ ...th.button, boxShadow: 'none', borderWidth: th.button.border ? 1 : undefined, borderRadius: Math.min(Number(th.button.borderRadius ?? 0), 6) }} />
                      <span className="mt-1 block h-2.5" style={{ ...th.button, boxShadow: 'none', borderWidth: th.button.border ? 1 : undefined, borderRadius: Math.min(Number(th.button.borderRadius ?? 0), 6) }} />
                    </span>
                  )}
                  <T w="50%" h={4} className="mt-0.5 text-[8.5px] font-medium">
                    {th.name}
                  </T>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </Chrome>
  )
}

function ScreenPreview() {
  const mode = useMode()
  return (
    <Chrome tab="preview">
      <div className="p-3">
        <T w="25%" h={4} className="mb-1.5 text-center text-[7.5px]" style={{ color: UI.muted, marginInline: 'auto' }}>
          Live preview
        </T>
        <div className="mx-auto h-[400px] w-[190px] overflow-hidden rounded-[22px] p-1.5" style={{ background: mode === 'wire' ? '#fff' : '#111', border: mode === 'wire' ? `1.5px solid ${W.ink}` : undefined }}>
          <div className="h-full overflow-hidden rounded-[17px]" style={{ transform: 'scale(1)', border: mode === 'wire' ? `1px dashed ${W.line}` : undefined }}>
            <PublicPage theme="zellige" compact />
          </div>
        </div>
      </div>
    </Chrome>
  )
}

function ScreenPublish() {
  const mode = useMode()
  return (
    <Chrome tab="edit">
      <div className="absolute inset-0" style={{ background: mode === 'wire' ? 'rgba(0,0,0,.08)' : 'rgba(20,14,10,.45)' }} />
      <Box className="absolute inset-x-0 bottom-0 rounded-t-[22px] p-3.5" style={{ background: UI.surface, borderRadius: '22px 22px 0 0' }} wire={{ background: '#fff', borderRadius: '16px 16px 0 0', borderStyle: 'solid', borderColor: W.ink }}>
        <T w="55%" h={9} className="text-[13px] font-bold">
          Your page is ready
        </T>
        <div className="mt-1.5 space-y-1">
          <T w="95%" h={4} className="text-[8px] leading-snug" style={{ color: UI.muted }}>
            There is no server: your whole page is compressed into this link.
          </T>
          {mode === 'wire' && <T w="70%" h={4}>{''}</T>}
        </div>
        <div className="mt-2">
          <Label>Share link · 623 characters</Label>
          <Input mono>elhaithemsaidberarma.github.io/link-in-bio/#/p/NoRgNARAMglgdgQwAQ…</Input>
        </div>
        <div className="mt-2 flex gap-1.5">
          <Btn primary>⧉ Copy link</Btn>
          <Btn>↗ Open page</Btn>
          <Btn>Share…</Btn>
        </div>
        <T w="75%" h={4} className="mt-2 text-[8px]" style={{ color: '#B45309' }}>
          ⚠ 1 link has an invalid URL and was left out.
        </T>
        <Box className="mt-2.5 flex gap-2.5 rounded-xl p-2" style={{ background: UI.raised, borderRadius: 12, boxShadow: `inset 0 0 0 1px ${UI.line}` }}>
          {mode === 'wire' ? (
            <svg width="84" height="84" viewBox="0 0 40 40" aria-hidden className="shrink-0">
              <rect x="1" y="1" width="38" height="38" fill="none" stroke={W.line} strokeWidth="1.2" />
              <path d="M1 1l38 38M39 1L1 39" stroke={W.line} strokeWidth=".8" />
            </svg>
          ) : (
            <QrArt />
          )}
          <div className="min-w-0">
            <T w="40%" h={6} className="text-[9.5px] font-semibold">
              QR code
            </T>
            <T w="90%" h={4} className="mt-1 text-[8px] leading-snug" style={{ color: UI.muted }}>
              Print it on a business card or a shop window.
            </T>
            <Btn className="mt-1.5">↓ Download PNG</Btn>
          </div>
        </Box>
      </Box>
    </Chrome>
  )
}

/** A decorative, deterministic QR-like pattern (the real app renders a scannable code). */
function QrArt() {
  const n = 25
  const cells: string[] = []
  let seed = 7
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
  const finder = (x: number, y: number) => x < 8 && y < 8 ? true : x >= n - 8 && y < 8 ? true : x < 8 && y >= n - 8
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rnd() > 0.52) cells.push(`M${x} ${y}h1v1h-1z`)
  const eye = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`
  return (
    <svg width="84" height="84" viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="shrink-0 rounded-md bg-white" aria-hidden shapeRendering="crispEdges">
      <path d={cells.join('') + eye(0, 0) + eye(n - 7, 0) + eye(0, n - 7)} fill="#111" fillRule="evenodd" />
    </svg>
  )
}

function ScreenPublic() {
  return <PublicPage theme="zellige" />
}

function ScreenBroken() {
  const mode = useMode()
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center" style={{ background: mode === 'wire' ? '#fff' : UI.bg, color: UI.ink, fontFamily: '"Bricolage Grotesque", system-ui, sans-serif' }}>
      {mode === 'wire' ? <span className="h-9 w-9 rounded-xl" style={{ background: W.fill }} /> : <Logo size={36} />}
      <T w="70%" h={10} className="mt-3 text-[16px] font-extrabold" style={{ marginInline: 'auto' }}>
        This link looks broken
      </T>
      <div className="mt-2 w-full space-y-1">
        <T w="95%" h={5} className="text-[9px] leading-snug" style={{ color: UI.muted, marginInline: 'auto' }}>
          The page is stored inside the link itself, so a link that was cut short or edited can’t be opened. Ask the owner to send it again.
        </T>
        {mode === 'wire' && <T w="80%" h={5} style={{ marginInline: 'auto' }}>{''}</T>}
      </div>
      <Btn primary className="mt-4">
        Create your own page
      </Btn>
    </div>
  )
}

export interface ScreenDef {
  id: string
  title: string
  note: string
  render: () => ReactNode
}

export const SCREENS: ScreenDef[] = [
  { id: 'profile', title: 'Profile', note: 'One card per job. Initials are the default avatar, so a share link stays short enough for a QR code.', render: () => <ScreenProfile /> },
  { id: 'links', title: 'Links', note: 'Edit inline, no modal. A drag handle plus arrow buttons for keyboard users, a show/hide switch, and validation shown only after the field loses focus.', render: () => <ScreenLinks /> },
  { id: 'social', title: 'Social icons', note: 'Generic glyphs with the network named as the label, so there are no third-party trademarks to license.', render: () => <ScreenSocial /> },
  { id: 'themes', title: 'Theme picker', note: 'Each swatch is a tiny real page: avatar plus two buttons in the theme’s actual styles, not just a colour dot.', render: () => <ScreenThemes /> },
  { id: 'preview', title: 'Live preview', note: 'On desktop the phone sits beside the form. On mobile it becomes the second tab, so there is never a cramped split view.', render: () => <ScreenPreview /> },
  { id: 'publish', title: 'Publish', note: 'A bottom sheet: copy, open, share and QR in one place, plus honest warnings about what will not be published.', render: () => <ScreenPublish /> },
  { id: 'public', title: 'Shared page', note: 'What visitors see: no editor chrome, a staggered entrance, and large tap targets (56 px tall buttons).', render: () => <ScreenPublic /> },
  { id: 'broken', title: 'Broken link', note: 'Links get truncated in chats. Instead of a blank page, explain why and offer the way forward.', render: () => <ScreenBroken /> },
]

export function Screen({ def, mode }: { def: ScreenDef; mode: Mode }) {
  return <ModeCtx.Provider value={mode}>{def.render()}</ModeCtx.Provider>
}

export function Phone({ children, label }: { children: ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 242))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div role="img" aria-label={label} className="relative mx-auto aspect-[9/19] w-full max-w-[260px] rounded-[38px] bg-[#141414] p-[9px] shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)]">
      <div ref={box} className="relative h-full overflow-hidden rounded-[30px] bg-white">
        <div className="absolute top-2 left-1/2 z-20 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-[#141414]" />
        <div className="absolute top-0 left-0 h-[510px] w-[242px] origin-top-left" style={{ transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  )
}
