import { ExerciseHeader } from '@/components/leasson/ExerciseHeader'
import type { CodeWritingExercise } from '@/types/lesson'

import styles from './ExerciseDescription.module.scss'

interface ExerciseDescriptionProps {
  exercise: CodeWritingExercise
}

export function ExerciseDescription({ exercise }: ExerciseDescriptionProps) {
  return (
    <ExerciseHeader
      instruction={exercise.title ?? 'Escreva a consulta SQL'}
      question={exercise.question}
    >
      {exercise.instructions && exercise.instructions.length > 0 && (
        <ul className={styles.instructionsList}>
          {exercise.instructions.map((inst, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: inst }} />
          ))}
        </ul>
      )}
    </ExerciseHeader>
  )
}