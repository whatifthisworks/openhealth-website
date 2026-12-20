import type { Module } from './modules'
import styles from './modules.module.css'

export default function ModuleIcon({ item }: { item: Module }) {
  return <span className={styles.icon} style={{ backgroundColor: item.color }} aria-hidden>
    <item.icon />
  </span>
}
