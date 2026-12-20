import { useId, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import styles from './betrieb.module.css'

export type PracticeSize = { therapists: number, workstations: number }
export type SizeControls = { size: PracticeSize, onSizeChange: (size: PracticeSize) => void }

export function describeSize({ therapists, workstations }: PracticeSize) {
  return therapists + (therapists === 1 ? ' Therapeut' : ' Therapeuten') + ' · '
    + workstations + (workstations === 1 ? ' Arbeitsplatz' : ' Arbeitsplätze')
}

function Count({ label, value, onChange }: { label: string, value: number, onChange: (n: number) => void }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  function step(delta: number) {
    setDraft(null)
    onChange(value + delta)
  }
  // Allow clearing the field while typing, but never price a partial or invalid count.
  return (
    <div className={styles.count}>
      <label htmlFor={id}>{label}</label>
      <div>
        <button type="button" aria-label={label + ' verringern'} disabled={value === 1} onClick={() => step(-1)}>
          <Minus size={17} aria-hidden />
        </button>
        <input id={id} type="number" inputMode="numeric" min={1} max={999} step={1} required
          value={draft ?? value} aria-invalid={draft !== null} aria-describedby={draft !== null ? id + '-error' : undefined}
          onChange={event => {
            const input = event.currentTarget
            if (input.validity.valid && /^\d+$/.test(input.value)) {
              setDraft(null)
              onChange(input.valueAsNumber)
            } else {
              setDraft(input.value)
            }
          }}
          onBlur={() => setDraft(null)}
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === 'Escape') event.currentTarget.blur()
          }} />
        <button type="button" aria-label={label + ' erhöhen'} disabled={value === 999} onClick={() => step(1)}>
          <Plus size={17} aria-hidden />
        </button>
      </div>
      {draft !== null && <small id={id + '-error'}>Ganze Zahl von 1 bis 999. Bis dahin gilt {value}.</small>}
    </div>
  )
}

export function PracticeSizeFields({ size, onSizeChange }: SizeControls) {
  return (
    <div role="group" aria-label="Praxisgröße" className={styles.size}>
      <Count label="Therapeuten" value={size.therapists} onChange={therapists => onSizeChange({ ...size, therapists })} />
      <Count label="Arbeitsplätze" value={size.workstations} onChange={workstations => onSizeChange({ ...size, workstations })} />
    </div>
  )
}
