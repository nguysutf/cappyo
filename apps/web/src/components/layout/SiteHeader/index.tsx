import { Flame, Gem, Star, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { getNivel } from '@/services/game'
import { getLearnerStats, type LearnerStats } from '@/services/progress'

import styles from './SiteHeader.module.scss'

export function SiteHeader() {
  const [stats, setStats] = useState<LearnerStats>({ xp: 0, streak: 0, hearts: 5, dailyGoal: 20, dailyXp: 0 })

  useEffect(() => {
    void getLearnerStats().then(setStats)
  }, [])

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/journeys/sql" className={styles.brand}>
          <img src="/logo.png" alt="Cappyo — voltar para a trilha" className={styles.logo} />
        </Link>
        <nav className={styles.nav} aria-label="Navegação principal">
          <Link to="/journeys/sql" className={styles.navLink}>Minha trilha</Link>
          <Link to="/cursos" className={styles.navLink}>Cursos</Link>
          <Link to="/laboratorio" className={styles.navLink}>Laboratório</Link>
          <Link to="/progresso" className={styles.navLink}>Progresso</Link>
        </nav>
        <div className={styles.stats}>
          <span className={`${styles.stat} ${styles.fogo}`} title="Dias seguidos">
            <Flame size={18} fill="currentColor" aria-hidden="true" /> {stats.streak}
            <span className="sr-only"> dias seguidos</span>
          </span>
          <span className={`${styles.stat} ${styles.xp}`} title="XP total">
            <Gem size={18} fill="currentColor" aria-hidden="true" /> {stats.xp}
            <span className="sr-only"> XP</span>
          </span>
          <span className={`${styles.stat} ${styles.nivel}`} title="Nível">
            <Star size={18} fill="currentColor" aria-hidden="true" />
            <span className="sr-only">Nível</span> {getNivel(stats.xp)}
          </span>
        </div>
        <Link to="/auth" className={styles.avatar} aria-label="Abrir perfil"><UserRound size={18} /></Link>
      </div>
    </header>
  )
}