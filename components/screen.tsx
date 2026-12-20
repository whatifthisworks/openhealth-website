'use client'

import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from 'lucide-react'

export default function Screen({ name, alt, priority = false, focus, note, onStep }: {
  name: string; alt: string; priority?: boolean; focus?: [number, number]; note?: string
  onStep?: (direction: -1 | 1) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const source = '/screens/' + name + '.png'

  function step(direction: -1 | 1) {
    onStep?.(direction)
    if (zoom) changeZoom(false)
  }

  function handleKey(event: KeyboardEvent) {
    if (!onStep || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  const swipe = onStep ? {
    onTouchStart(event: TouchEvent) {
      const { clientX: x, clientY: y } = event.touches[0]
      start.current = event.touches.length === 1 && !(zoom && dialog.current?.open) ? { x, y } : null
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return
      const touch = event.changedTouches[0]
      const dx = touch.clientX - start.current.x
      const dy = touch.clientY - start.current.y
      start.current = null
      if (Math.abs(dx) > Math.max(50, Math.abs(dy))) step(dx > 0 ? -1 : 1)
    },
  } : undefined

  function changeZoom(next: boolean) {
    setZoom(next)
    requestAnimationFrame(() => {
      const area = viewport.current
      if (!area) return
      area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2
      area.scrollTop = (area.scrollHeight - area.clientHeight) * ((focus?.[1] ?? 50) / 100)
    })
  }

  return (
    <>
      <button className="screen" aria-label={'Vergrößern – ' + alt} onKeyDown={handleKey} {...swipe}
        onClick={event => {
          const image = event.currentTarget.querySelector('img')!
          dialog.current?.showModal()
          changeZoom(!onStep && window.innerWidth < 760 && image.naturalWidth > image.naturalHeight)
        }}>
        <img src={source} alt={alt} loading={priority ? 'eager' : 'lazy'} key={name} />
        {focus && <span className="marker" aria-hidden style={{left: focus[0] + '%', top: focus[1] + '%'}} />}
        <span className="expand-icon" aria-hidden><Expand size={18} /></span>
      </button>
      <dialog ref={dialog} className="viewer" aria-label="Bildschirmaufnahme" onKeyDown={handleKey} onClick={e => {
        if (e.target === e.currentTarget) dialog.current?.close()
      }}>
        <div className="viewer-inner">
          <div className="flex items-center gap-2">
            <p className="grow" aria-live="polite">{note ?? alt}</p>
            {onStep && <>
              <button type="button" aria-label="Vorheriges Bild" onClick={() => step(-1)}><ChevronLeft /></button>
              <button type="button" aria-label="Nächstes Bild" onClick={() => step(1)}><ChevronRight /></button>
            </>}
            <button type="button" aria-label={zoom ? 'Einpassen' : 'Hineinzoomen'} onClick={() => changeZoom(!zoom)}>
              {zoom ? <ZoomOut /> : <ZoomIn />}
            </button>
            <button type="button" aria-label="Schließen" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <div ref={viewport} className={zoom ? 'zoomed' : ''} {...swipe}>
            <img src={source} alt={alt} loading="lazy" />
          </div>
        </div>
      </dialog>
    </>
  )
}
