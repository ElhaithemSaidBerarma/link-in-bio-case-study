import { useId, useState, type ReactNode } from 'react'
import { Phone, SCREENS, Screen } from './screens'

/** First concept (v1): what the publish step looked like before testing it against the personas. */
function V1Publish() {
  return (
    <div className="flex h-full flex-col bg-[#ECECEC] px-3 pt-9 pb-3 font-[system-ui] text-[#222]">
      <p className="text-[13px] font-bold">Link-in-bio generator</p>
      <div className="mt-2 space-y-1.5 text-[8.5px]">
        {['Name', 'Bio', 'Avatar URL', 'Link 1 title', 'Link 1 URL', 'Link 2 title', 'Link 2 URL', 'Link 3 title', 'Link 3 URL', 'Theme (1–8)'].map((l) => (
          <label key={l} className="block">
            {l}
            <span className="mt-0.5 block h-[18px] border border-[#999] bg-white" />
          </label>
        ))}
      </div>
      <span className="mt-2 inline-flex h-6 w-fit items-center border border-[#555] bg-[#ddd] px-2 text-[9px]">Generate URL</span>
      <p className="mt-2 text-[8px]">Your URL:</p>
      <span className="mt-0.5 block h-14 overflow-hidden border border-[#999] bg-white p-1 font-mono text-[6.5px] leading-[1.35] break-all text-[#444]">
        https://elhaithemsaidberarma.github.io/link-in-bio/#/p/NoRgNARAMglgdgQwAQCMBOB7A7gUwgYwgF2gQQgB2BbGG6WgN4ABPAEeSqi8yrdMAxlb54B6AjBYnBkk5mhAVKHzgDN1XTDAyfQlPcAj8UHC8T9UvVKYw…
      </span>
      <p className="mt-1 text-[7.5px] text-[#777]">Copy the URL above.</p>
    </div>
  )
}

const PUBLISH = SCREENS.find((s) => s.id === 'publish')!

export function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const id = useId()
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,320px)_1fr]">
      <div className="relative mx-auto mt-8 w-full max-w-[260px]">
        <div className="relative">
          <Phone label="Concept v1 publish screen">
            <V1Publish />
          </Phone>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-hidden>
            <Phone label="">
              <Screen def={PUBLISH} mode="final" />
            </Phone>
          </div>
          <div className="pointer-events-none absolute inset-y-4 w-0.5 bg-primary" style={{ left: `${pos}%` }} aria-hidden>
            <span className="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-on-primary shadow-lg">⇆</span>
          </div>
          <span className="absolute -top-8 left-2 rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] text-white">v1</span>
          <span className="absolute -top-8 right-2 rounded-full bg-primary px-2 py-0.5 font-mono text-[10px] text-on-primary">shipped</span>
        </div>
        <label htmlFor={id} className="sr-only">
          Compare concept v1 with the shipped design
        </label>
        <input id={id} type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} className="mt-5 w-full accent-[var(--primary)]" aria-valuetext={`${pos}% shipped design shown`} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Diff title="One long form" fix="Cards per job, plus a live preview">
          v1 was a flat list of fields with a fixed three links and a “theme number”. Lina couldn’t see what she was making until she opened the result.
        </Diff>
        <Diff title="A raw 600-character URL" fix="A share sheet: copy, open, share, QR">
          Copying a URL out of a textarea on a phone is fiddly, and v1 had no QR code at all, which Yacine needed for his market stand.
        </Diff>
        <Diff title="Silent failures" fix="Inline validation plus a publish summary">
          A mistyped link simply produced a dead button. Now invalid links are flagged while editing, and the publish sheet says what was left out.
        </Diff>
        <Diff title="Avatar by URL" fix="Initials, emoji or photo upload">
          Asking for an image URL assumed hosting nobody had. Uploads are cropped and compressed to 128 px; initials keep links QR-sized.
        </Diff>
      </div>
    </div>
  )
}

function Diff({ title, fix, children }: { title: string; fix: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-surface p-4 ring-1 ring-line">
      <p className="text-sm text-muted line-through decoration-primary/60">{title}</p>
      <p className="mt-0.5 font-semibold">{fix}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  )
}
