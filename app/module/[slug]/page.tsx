import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, CirclePlay, KeyRound } from 'lucide-react'
import { demoUrl } from '@/content/demo'
import { docs } from '@/content/documentation'
import { moduleMetadata } from '@/content/social'
import ModuleIcon from '../module-icon'
import { demoLink, modules } from '../modules'
import { examples } from './examples'
import Access from './access'
import Gallery from './gallery'
import styles from './detail.module.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return modules.map(({ slug }) => ({ slug }))
}

function findModule(slug: string) {
  return modules.find(item => item.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const item = findModule((await params).slug)
  return moduleMetadata(item.slug, { title: item.name, description: item.summary })
}

export default async function ModuleDetail({ params }: Props) {
  const item = findModule((await params).slug)
  const { name, category, forms, dependencies } = item
  const { text, captions, related, guide } = examples[item.id]
  const demo = demoLink(item, demoUrl)
  const count = !forms.length ? 'Praxisanzeige' : forms.length === 1 ? '1 Formular' : forms.length + ' Formulare'

  return (
    <>
      <header className={styles.hero}>
        <div className={'wrap ' + styles.intro}>
          <div className={styles.copy}>
            <Link href="/module/" className={styles.back}><ArrowLeft size={17} aria-hidden /> Zur Modulübersicht</Link>
            <div className={styles.identity}>
              <ModuleIcon item={item} />
              <div>
                <div className={styles.category}>{category} · {count}</div>
                <h1>{name}</h1>
              </div>
            </div>
            <p>{item.description}</p>
            <div className={styles.actions}>
              {demo && <a className="btn btn-blue" href={demo}><CirclePlay size={20} aria-hidden /> Demo ansehen</a>}
              {forms.length > 0 && <a className={demo ? 'text-link' : 'btn btn-white'} href="#formulare">
                {forms.length === 1 ? 'Formular' : 'Formulare'} ansehen <ArrowDown size={18} aria-hidden />
              </a>}
              <a className="text-link" href="#zugriffsrechte"><KeyRound size={18} aria-hidden /> Zugriffsrechte</a>
              {guide && <a className="text-link" href={docs + 'start/' + guide} hrefLang="en">
                Anleitung (EN) <ArrowUpRight size={18} aria-hidden />
              </a>}
            </div>
          </div>
          <Gallery key={item.id} id={item.id} name={name} captions={captions} />
        </div>
      </header>
      <div className={'wrap ' + styles.content}>
        <div>
          <section>
            <h2>Beispiel aus der Testpraxis</h2>
            <p>{text}</p>
          </section>
          <Access item={item} />
          {forms.length > 0 && <section className={styles.forms} id="formulare">
            <h2>{forms.length === 1 ? 'Enthaltenes Formular' : 'Enthaltene Formulare'}</h2>
            {forms.map((form, index) => (
              <details key={form.name} open={index === 0}>
                <summary>
                  {form.name}
                  <span>{form.fields.length === 1 ? '1 Feld' : form.fields.length + ' Felder'}</span>
                  <ChevronDown size={19} aria-hidden />
                </summary>
                <ul>{form.fields.map(field => <li key={field}>{field}</li>)}</ul>
              </details>
            ))}
          </section>}
        </div>
        <aside className={styles.info} aria-labelledby="info">
          <h2 id="info">Modulinfos</h2>
          <dl>
            <div><dt>Fachbereich</dt><dd>{item.area}</dd></div>
            <div><dt>Modultyp</dt><dd>{item.kind}</dd></div>
            <div><dt>Version</dt><dd>{item.version}</dd></div>
            <div><dt>Herausgeber</dt><dd>{item.author}</dd></div>
            <div><dt>Lizenz</dt><dd>{item.license}</dd></div>
            {dependencies.map(dep => {
              const parent = modules.find(m => m.id === dep.id)
              return <div key={dep.id}>
                <dt>Benötigt</dt>
                <dd>{parent
                  ? <Link href={'/module/' + parent.slug + '/'}>{parent.name} {dep.version}</Link>
                  : dep.id + ' ' + dep.version}</dd>
              </div>
            })}
            {item.optional.length > 0 && <div>
              <dt>Optional</dt>
              <dd>{item.optional.map((id, index) => {
                const extra = modules.find(m => m.id === id)!
                return <span key={id}>{index > 0 && ', '}<Link href={'/module/' + extra.slug + '/'}>{extra.name}</Link></span>
              })}</dd>
            </div>}
          </dl>
          {item.requirement && <p>{item.requirement}</p>}
          <h3>Lokal ausprobieren</h3>
          <p>Wähle in OpenHealth unter <strong>Module</strong> den Eintrag „{name}“. Prüfe die Rechte, installiere das Modul und aktiviere es anschließend. Verwende nur erfundene Daten.</p>
          <a className="text-link" href={docs + 'modules/lifecycle/'} hrefLang="en">
            Installation und Rechte (EN) <ArrowUpRight aria-hidden />
          </a>
        </aside>
      </div>
      <section className={'wrap ' + styles.more}>
        <h2>Passende Module</h2>
        <div>
          {modules.filter(m => related.includes(m.id)).map(other => (
            <Link href={'/module/' + other.slug + '/'} key={other.id}>
              <ModuleIcon item={other} />
              <div><h3>{other.name}</h3><p>{other.summary}</p></div>
              <ArrowRight size={20} aria-hidden />
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
