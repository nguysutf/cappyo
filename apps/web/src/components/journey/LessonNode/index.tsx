import { Check, Hourglass, Lock, Play } from 'lucide-react'

import styles from './LessonNode.module.scss'

export type LessonStatus = 'completed' | 'current' | 'locked' | 'soon'

interface LessonNodeProps {
  index: number
  title: string
  status: LessonStatus
  color: string
  /** deslocamento horizontal do zigue-zague, em px */
  offset: number
  /** fica dourada quando o módulo inteiro foi concluído */
  golden?: boolean
  onStart: () => void
}

const statusLabel = {
  completed: 'concluída',
  current: 'disponível',
  locked: 'bloqueada',
  soon: 'em breve',
}

const icons = { completed: Check, current: Play, locked: Lock, soon: Hourglass }

export function LessonNode({ index, title, status, color, offset, golden = false, onStart }: LessonNodeProps) {
  const Icon = icons[status]
  const bloqueada = status === 'locked' || status === 'soon'

  return (
    <li className={`${styles.item} ${styles[status]}`} style={{ '--offset': `${offset}px` } as React.CSSProperties}>
      {status === 'current' && <span className={styles.bubble} aria-hidden="true">Começar</span>}
      <button
        type="button"
        className={`${styles.node} ${golden ? styles.golden : styles[color]}`}
        data-no={status}
        onClick={onStart}
        disabled={bloqueada}
        aria-label={`Lição ${index}: ${title}, ${statusLabel[status]}`}
      >
        <Icon size={30} strokeWidth={3} aria-hidden="true" fill={status === 'current' ? 'currentColor' : 'none'} />
      </button>
      <span className={styles.title} aria-hidden="true">{title}</span>
    </li>
  )
}