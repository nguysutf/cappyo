import { Heart, X } from 'lucide-react'

import styles from './ProgressBar.module.scss'

interface ProgressBarProps {
  current: number
  total: number
  progressPercentage: number
  onClose?: () => void
  hearts?: number
}

export function ProgressBar({
  current,
  total,
  progressPercentage,
  onClose,
  hearts = 5,
}: ProgressBarProps) {
  return (
    <div className={styles.progressContainer}>
      {onClose && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Sair da lição"
          title="Sair da lição"
        >
          <X size={24} />
        </button>
      )}

      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={Math.round(progressPercentage)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso da lição"
      >
        <div
          className={styles.fill}
          style={{ width: `${Math.min(100, Math.max(0, progressPercentage))}%` }}
        />
      </div>

      <span className={styles.label}>
        {current} / {total}
      </span>
      <span className={styles.hearts} aria-label={`${hearts} vidas restantes`}>
        <Heart key={hearts} className={styles.perdeu} size={24} fill="currentColor" aria-hidden="true" />
        {hearts}
      </span>
    </div>
  )
}