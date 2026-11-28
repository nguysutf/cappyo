import { Flame, Gem, GraduationCap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import cappyJoinha from '@/assets/cappy/cappy-joinha.png'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Cappy } from '@/components/ui/Cappy'
import { sqlJourney } from '@/data/sqlJourney'
import { getNivel, XP_POR_NIVEL } from '@/services/game'
import { getJourney } from '@/services/journeyService'
import { getConcluidas, getLearnerStats, syncProgressFromSupabase, type LearnerStats } from '@/services/progress'

import styles from './Progress.module.scss'

interface BarraProps {
  valor: number
  total: number
  rotulo: string
  className?: string
}

function Barra({ valor, total, rotulo, className }: BarraProps) {
  return (
    <div
      className={`${styles.barra} ${className ?? ''}`}
      role="progressbar"
      aria-label={rotulo}
      aria-valuenow={valor}
      aria-valuemin={0}
      aria-valuemax={total}
    >
      <div className={styles.preenchido} style={{ width: `${Math.min(100, (valor / total) * 100)}%` }} />
    </div>
  )
}

function mensagem(stats: LearnerStats, metaBatida: boolean) {
  if(metaBatida) return 'Meta de hoje batida! Mandou bem.'
  if(stats.dailyXp > 0) return `Faltam ${stats.dailyGoal - stats.dailyXp} XP para a meta de hoje.`
  if(stats.streak > 0) return 'Faça uma lição hoje para não perder a sequência.'

  return 'Bora começar? Uma lição já conta para a meta de hoje.'
}

export function ProgressPage() {
  const navigate = useNavigate()
  const [stats, setStats] = useState<LearnerStats>({ xp: 0, streak: 0, hearts: 5, dailyGoal: 20, dailyXp: 0 })
  const [concluidas, setConcluidas] = useState(getConcluidas)
  const [journey, setJourney] = useState(sqlJourney)

  useEffect(() => {
    void getLearnerStats().then(setStats)
    void syncProgressFromSupabase().then(setConcluidas)
    void getJourney('sql').then(setJourney)
  }, [])

  const nivel = getNivel(stats.xp)
  const xpNoNivel = stats.xp % XP_POR_NIVEL
  const todasLicoes = journey.flatMap((m) => m.lessons)
  const feitas = todasLicoes.filter((l) => concluidas.includes(l.id)).length
  const proxima = todasLicoes.find((l) => !concluidas.includes(l.id) && l.available)
  const metaBatida = stats.dailyXp >= stats.dailyGoal

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        <h1>Meu progresso</h1>

        <section className={styles.conversa} aria-live="polite">
          {metaBatida
            ? <Cappy humor="acertou" tamanho={130} />
            : <img className={styles.cappy} src={cappyJoinha} alt="" draggable={false} />}
          <p className={styles.balao}>{mensagem(stats, metaBatida)}</p>
        </section>

        <ul className={styles.estatisticas} aria-label="Estatísticas">
          <li className={styles.fogo}>
            <Flame size={28} fill="currentColor" aria-hidden="true" />
            <strong>{stats.streak}</strong>
            <span>{stats.streak === 1 ? 'dia seguido' : 'dias seguidos'}</span>
          </li>
          <li className={styles.joia}>
            <Gem size={28} fill="currentColor" aria-hidden="true" />
            <strong>{stats.xp}</strong>
            <span>XP no total</span>
          </li>
          <li className={styles.capelo}>
            <GraduationCap size={28} aria-hidden="true" />
            <strong>{feitas}/{todasLicoes.length}</strong>
            <span>lições feitas</span>
          </li>
        </ul>

        <section className={styles.card}>
          <div className={styles.nivel}>
            <span className={styles.selo} aria-hidden="true">{nivel}</span>
            <div>
              <h2>Nível {nivel}</h2>
              <p>{XP_POR_NIVEL - xpNoNivel} XP para o nível {nivel + 1}</p>
            </div>
          </div>
          <Barra valor={xpNoNivel} total={XP_POR_NIVEL} rotulo={`XP para o nível ${nivel + 1}`} className={styles.roxa} />
        </section>

        <section className={styles.card}>
          <h2>Meta de hoje</h2>
          <Barra valor={stats.dailyXp} total={stats.dailyGoal} rotulo="Meta diária de XP" className={styles.laranja} />
          <p>{Math.min(stats.dailyXp, stats.dailyGoal)} de {stats.dailyGoal} XP</p>
        </section>

        <section className={styles.card}>
          <h2>Módulos</h2>
          <ul className={styles.modulos}>
            {journey.map((mod) => {
              const feitasNoModulo = mod.lessons.filter((l) => concluidas.includes(l.id)).length

              return (
                <li key={mod.id} className={styles[mod.color]}>
                  <div className={styles.moduloTopo}>
                    <span>{mod.title}</span>
                    <span>{feitasNoModulo} de {mod.lessons.length}</span>
                  </div>
                  <Barra valor={feitasNoModulo} total={mod.lessons.length} rotulo={`Progresso em ${mod.title}`} />
                </li>
              )
            })}
          </ul>
        </section>

        {proxima ? (
          <button
            type="button"
            className={styles.continuar}
            onClick={() => navigate(`/journeys/sql/leasson/${proxima.id}`)}
          >
            Continuar: {proxima.title}
          </button>
        ) : (
          <p className={styles.aviso}>Você fez todas as lições disponíveis. Novas lições em breve!</p>
        )}
      </main>
    </div>
  )
}