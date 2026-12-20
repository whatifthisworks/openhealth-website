import Tour from '@/components/tour'
import { pageMetadata } from '@/content/social'

export const metadata = pageMetadata('rundgang', {
  title: 'Praxisrundgang',
  description: 'Zwei interaktive Rundgänge mit Testdaten. Begleite eine Physiotherapie-Serie oder erprobe den Weg vom Erstkontakt bis zur Privatrechnung in der Psychotherapie.',
})

export default function Rundgang() {
  return (
    <div className="tour-page">
      <Tour />
    </div>
  )
}
