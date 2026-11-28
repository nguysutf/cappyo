import { useEffect, useState, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { ExerciseRenderer } from '@/components/leasson/exercises/ExerciseRenderer'
import { FeedbackFooter } from '@/components/leasson/FeedbackFooter'
import { LeassonLayout } from '@/components/leasson/layout'
import { LessonCompletion } from '@/components/leasson/LessonCompletion'
import { ProgressBar } from '@/components/leasson/ProgressBar'
import { Button } from '@/components/ui/Button'
import { Cappy } from '@/components/ui/Cappy'
import { useLesson } from '@/hooks/useLesson'
import { VIDAS_POR_LICAO } from '@/services/game'
import { lessonService } from '@/services/lessonService'
import { recordExerciseAttempt, recordLessonCompletion } from '@/services/progress'
import type { ExecutionResult } from '@/types/database'
import type { LessonSession } from '@/types/lesson'

export function SqlLessonPage() {
  const navigate = useNavigate()
  const { lessonId = 'sql-intro-01' } = useParams()
  const [session, setSession] = useState<LessonSession | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [vidas, setVidas] = useState(VIDAS_POR_LICAO)
  const [lastExecution, setLastExecution] = useState<ExecutionResult | undefined>(undefined)

  useEffect(() => {
    let isMounted = true

    lessonService
      .getLessonSession('sql', lessonId)
      .then((data) => {
        if(isMounted) {
          setSession(data)
          setIsLoading(false)
        }
      })
      .catch((err) => {
        console.error('Failed to load lesson:', err)
        if(isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [lessonId])

  const {
    currentIndex,
    currentExercise,
    totalExercises,
    progressPercentage,
    userAnswer,
    feedback,
    isCompleted,
    isLastExercise,
    summary,
    handleSelectAnswer,
    handleCheckAnswer,
    handleNext,
    handleRestart,
  } = useLesson(session)

  const handleExit = useCallback(() => {
    navigate('/journeys/sql')
  }, [navigate])

  useEffect(() => {
    if(isCompleted) {
      void recordLessonCompletion(lessonId, {
        accuracy: summary.accuracyPercentage,
        exercisesCompleted: summary.total,
        xpEarned: summary.xpEarned,
      })
    }
  }, [isCompleted, lessonId, summary.accuracyPercentage, summary.total, summary.xpEarned])

  useEffect(() => {
    if(feedback && !feedback.isCorrect) setVidas((v) => v - 1)
  }, [feedback])

  const recomecar = () => {
    setVidas(VIDAS_POR_LICAO)
    handleRestart()
  }

  const handleTriggerCheck = useCallback(() => {
    const result = handleCheckAnswer(lastExecution)

    if(result && currentExercise) {
      void recordExerciseAttempt(lessonId, currentExercise.id, result.userAnswer, result.isCorrect, lastExecution)
    }
  }, [currentExercise, handleCheckAnswer, lastExecution, lessonId])

  // Global keyboard shortcuts: Enter confirms or proceeds to next question
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid intercepting Enter inside Monaco or input elements
      const target = e.target as HTMLElement

      if(target.closest('.monaco-editor') || ['INPUT', 'TEXTAREA'].includes(target.tagName)) {
        return
      }

      if(e.key === 'Enter') {
        if(feedback !== null) {
          e.preventDefault()
          handleNext()
        } else if(userAnswer.trim().length > 0) {
          e.preventDefault()
          handleTriggerCheck()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [feedback, userAnswer, handleNext, handleTriggerCheck])

  if(isLoading) {
    return (
      <LeassonLayout>
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          Carregando lição...
        </div>
      </LeassonLayout>
    )
  }

  if(isCompleted) {
    return (
      <LeassonLayout
        header={
          <ProgressBar
            current={totalExercises}
            total={totalExercises}
            progressPercentage={100}
            onClose={handleExit}
            hearts={vidas}
          />
        }
      >
        <LessonCompletion
          summary={summary}
          onRestart={recomecar}
          onExit={handleExit}
        />
      </LeassonLayout>
    )
  }

  if(vidas <= 0 && !feedback) {
    return (
      <LeassonLayout>
        <div role="alert" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <Cappy humor="dormindo" tamanho={220} />
          <h1>Suas vidas acabaram!</h1>
          <p>Revise o conteúdo e tente de novo.</p>
          <Button onClick={recomecar}>Tentar de novo</Button>
          <Button variant="outline" onClick={handleExit}>Voltar à trilha</Button>
        </div>
      </LeassonLayout>
    )
  }

  if(!currentExercise) {
    return (
      <LeassonLayout>
        <div style={{ textAlign: 'center', padding: '48px' }}>
          Nenhum exercício encontrado.
        </div>
      </LeassonLayout>
    )
  }

  return (
    <LeassonLayout
      header={
        <ProgressBar
          current={currentIndex + 1}
          total={totalExercises}
          progressPercentage={progressPercentage}
          onClose={handleExit}
          hearts={vidas}
        />
      }
      footer={
        <FeedbackFooter
          feedback={feedback}
          canCheck={userAnswer.trim().length > 0}
          onCheck={handleTriggerCheck}
          onNext={handleNext}
          isLastExercise={isLastExercise}
        />
      }
    >
      <ExerciseRenderer
        key={currentExercise.id}
        exercise={currentExercise}
        userAnswer={userAnswer}
        onAnswerChange={handleSelectAnswer}
        feedback={feedback}
        onExecutionComplete={setLastExecution}
      />
    </LeassonLayout>
  )
}

export default SqlLessonPage