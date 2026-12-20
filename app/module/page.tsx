import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { demoUrl } from '@/content/demo'
import { pageMetadata } from '@/content/social'
import Catalog from './catalog'
import styles from './modules.module.css'

export const metadata = pageMetadata('module', {
  title: 'Module entdecken',
  description: 'Durchsuche die mitgelieferten OpenHealth-Module, sieh dir ihre Formulare an und öffne passende Beispiele in der Online-Demo.',
})

export default function Modules() {
  return (
    <>
      <Catalog demoUrl={demoUrl} />
      <section className={'wrap ' + styles.more}>
        <div>
          <h2>Ein eigenes Modul entwickeln</h2>
          <p>Mit dem OpenHealth-SDK kannst du eigene Formulare erstellen und an Testfällen prüfen.</p>
        </div>
        <Link className="text-link" href="/entwickler/#module">Zum Modul-SDK <ArrowRight aria-hidden /></Link>
      </section>
    </>
  )
}
