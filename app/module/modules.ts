import {
  AudioLines, Brain, BriefcaseMedical, ClipboardCheck, ClipboardList, Dumbbell, Eye, FileCheck2, Hand, HeartPulse, Leaf,
  ListChecks, Mail, MessagesSquare, Microscope, Monitor, ReceiptText, Route, ScanLine, Smile, Stethoscope,
  ShieldCheck, UsersRound, type LucideIcon,
} from 'lucide-react'
import manifests from '@/content/modules.json'

export const categories = ['Therapie', 'Medizin', 'Verordnungen', 'Praxisalltag'] as const
export type ModuleId = keyof typeof manifests
type Listing = {
  category: typeof categories[number]
  icon: LucideIcon
  color: string
  summary: string
  demo?: 'physiotherapie' | 'psychotherapie' | 'hausarztpraxis' | 'zahnarztpraxis'
}

// Keep the editorial order and short card text separate from the manifest data.
const listings: Record<ModuleId, Listing> = {
  physiotherapy: {
    category: 'Therapie', icon: Dumbbell, color: '#2365e6', demo: 'physiotherapie',
    summary: 'Terminserien planen, Sitzungen dokumentieren und Übungspläne erstellen.',
  },
  psychotherapy: {
    category: 'Therapie', icon: Brain, color: '#8551ce', demo: 'psychotherapie',
    summary: 'Anträge verfolgen und sehen, wie viele Sitzungen noch bewilligt sind.',
  },
  'general-practice': {
    category: 'Medizin', icon: Stethoscope, color: '#078777', demo: 'hausarztpraxis',
    summary: 'Diagnosen, Medikamente, Impfungen und Laborwerte in der Akte festhalten.',
  },
  dentistry: {
    category: 'Medizin', icon: Smile, color: '#cf6022', demo: 'zahnarztpraxis',
    summary: 'Befunde im Zahnschema erfassen und Heil- und Kostenpläne vergleichen.',
  },
  'patient-intake': {
    category: 'Praxisalltag', icon: ClipboardCheck, color: '#237394',
    summary: 'Anfragen sortieren, Plätze anbieten und vertrauliche Aufnahmebögen vor der Übernahme prüfen.',
  },
  'private-therapy': {
    category: 'Therapie', icon: BriefcaseMedical, color: '#7158c8',
    summary: 'Kostenzusagen, Sitzungen und Zahlungen in einer psychotherapeutischen Privatpraxis abgleichen.',
  },
  paperlesspaper: {
    category: 'Praxisalltag', icon: Monitor, color: '#00563e',
    summary: 'Türschilder, Wegweiser und Öffnungszeiten als Vorschau prüfen und an E-Paper-Rahmen senden.',
  },
  'speech-therapy': {
    category: 'Therapie', icon: AudioLines, color: '#cf4276',
    summary: 'Sprachübungen planen und Fortschritte bis zum Bericht festhalten.',
  },
  radiology: {
    category: 'Medizin', icon: ScanLine, color: '#326683',
    summary: 'MRT-Aufträge und Befunde prüfen. Optional eine Testserie mit Orthanc und OHIF ansehen.',
  },
  'occupational-therapy': {
    category: 'Therapie', icon: Hand, color: '#337bb4',
    summary: 'Alltagsziele vereinbaren und bei Änderungen mit dem ersten Befund abgleichen.',
  },
  'psychotherapy-care': {
    category: 'Therapie', icon: Route, color: '#7158c8',
    summary: 'Therapiephasen und Sitzungen planen, von der Anamnese bis zur Nachsorge.',
  },
  'therapy-group': {
    category: 'Therapie', icon: UsersRound, color: '#167e92',
    summary: 'Gruppenplätze und Wartelisten verwalten und Rückmeldungen einzeln festhalten.',
  },
  psychometry: {
    category: 'Therapie', icon: ListChecks, color: '#c05345',
    summary: 'Eigene Fragebögen anlegen, Testwerte erfassen und Aufgaben vereinbaren.',
  },
  ophthalmology: {
    category: 'Medizin', icon: Eye, color: '#5857cb',
    summary: 'Messwerte für jedes Auge getrennt erfassen und die Messqualität beurteilen.',
  },
  naturopathy: {
    category: 'Medizin', icon: Leaf, color: '#418346',
    summary: 'Erstgespräche, Privatleistungen und den Behandlungsverlauf dokumentieren.',
  },
  'family-care': {
    category: 'Medizin', icon: HeartPulse, color: '#d94953', demo: 'hausarztpraxis',
    summary: 'Änderungen an der Medikation verfolgen und Laborbefunde zur Prüfung vormerken.',
  },
  'dental-lab': {
    category: 'Medizin', icon: Microscope, color: '#0a8199', demo: 'zahnarztpraxis',
    summary: 'Material und Zahnfarbe festlegen und den Eingang von Laborarbeiten prüfen.',
  },
  billing: {
    category: 'Praxisalltag', icon: ReceiptText, color: '#238263', demo: 'physiotherapie',
    summary: 'Privatrechnungen erstellen und Zahlungen, Stornos und Erstattungen abgleichen.',
  },
  hmv: {
    category: 'Verordnungen', icon: ClipboardList, color: '#415bd1',
    summary: 'Muster 13 mit Testdaten für alle fünf Heilmittelbereiche ausfüllen.',
  },
  remedies: {
    category: 'Verordnungen', icon: FileCheck2, color: '#147a9c', demo: 'physiotherapie',
    summary: 'Physiotherapie-Verordnungen mit Zuzahlung, Hausbesuch und Korrekturen prüfen.',
  },
  gespraech: {
    category: 'Praxisalltag', icon: MessagesSquare, color: '#a048a2', demo: 'psychotherapie',
    summary: 'Gespräche mit Datum und den getroffenen Vereinbarungen festhalten.',
  },
  'therapy-insurance': {
    category: 'Praxisalltag', icon: ShieldCheck, color: '#237394',
    summary: 'Versicherungsnachweise erfassen und die Quartalsprüfung im TI-Testbetrieb vorbereiten.',
  },
  kim: {
    category: 'Praxisalltag', icon: Mail, color: '#4469b6', demo: 'hausarztpraxis',
    summary: 'Nachrichten als lokale EML-Datei vorbereiten. Der Versand bleibt ausgeschaltet.',
  },
}

export const modules = (Object.keys(listings) as ModuleId[]).map(id => ({
  id, ...manifests[id], ...listings[id],
}))

export type Module = typeof modules[number]

export function demoLink(item: Module, base: string) {
  if (!item.demo) return
  const url = new URL(base)
  url.searchParams.set('fachbereich', item.demo)
  return url.href
}
