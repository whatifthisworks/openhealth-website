'use client'

import { useState } from 'react'
import Screen from '@/components/screen'
import type { ModuleId } from '../modules'
import styles from './detail.module.css'

export default function Gallery({ id, name, captions }: {
  id: ModuleId; name: string; captions: string[]
}) {
  const [index, setIndex] = useState(0)
  const path = (i: number) => 'module/' + id + '/' + (i + 1)
  const position = (index + 1) + ' / ' + captions.length

  return (
    <figure className={'frame ' + styles.preview} aria-label={'Bildergalerie für ' + name}>
      <Screen name={path(index)} alt={name + ' – ' + captions[index]} priority
        note={position + ' · ' + captions[index]}
        onStep={step => setIndex(current => (current + step + captions.length) % captions.length)} />
      <div className={styles.thumbnails}>
        {captions.map((caption, i) => {
          const src = '/screens/' + path(i) + '.png'
          return (
            <a key={src} href={src} aria-current={index === i ? 'true' : undefined}
              aria-label={'Bild ' + (i + 1) + ' – ' + caption}
              onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                setIndex(i)
              }}>
              <img src={src} alt="" width={144} height={90} />
            </a>
          )
        })}
      </div>
      <figcaption aria-live="polite">{captions[index]}<span>{position}</span></figcaption>
    </figure>
  )
}
