import type { ReactNode } from 'react'

import cappy from '@/assets/cappy/cappy-notebook.png'

import styles from './ExerciseHeader.module.scss'

interface ExerciseHeaderProps {
  /** O que o aluno precisa fazer, ex.: "Escolha a resposta certa". */
  instruction: string
  question: ReactNode
  children?: ReactNode
}

export function ExerciseHeader({ instruction, question, children }: ExerciseHeaderProps) {
  return (
    <div className={styles.header}>
      <p className={styles.instruction}>{instruction}</p>

      <div className={styles.conversa}>
        <img className={styles.cappy} src={cappy} alt="" draggable={false} />
        <div className={styles.balao}>
          <h1 className={styles.question}>{question}</h1>
          {children}
        </div>
      </div>
    </div>
  )
}