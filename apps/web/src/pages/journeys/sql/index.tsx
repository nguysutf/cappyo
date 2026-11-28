import { Flame, Target, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import cappyOculos from '@/assets/cappy/cappy-oculos.png'
import type { LessonStatus } from '@/components/journey/LessonNode'
import { ModuleSection } from '@/components/journey/ModuleSection'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { formatar } from '@/components/theory/TheoryContent'
import { Cappy } from '@/components/ui/Cappy'
import { sqlJourney } from '@/data/sqlJourney'
import { theory } from '@/data/theory'
import { getJourney } from '@/services/journeyService'
import { getConcluidas, getLearnerStats, syncProgressFromSupabase, type LearnerStats } from '@/services/progress'

import styles from './journey.module.scss'

// Todas as dicas da teoria; troca uma por dia
const DICAS = theory.flatMap((mod) => mod.sections.flatMap((secao) => secao.blocks
  .filter((bloco) => bloco.type === 'tip' && bloco.tone === 'dica')
  .map((bloco) => ({ texto: (bloco as { text: string }).text, moduloId: mod.moduleId }))))

function dicaDoDia() {
  const dia = Math.floor(Date.now() / 86_400_000)

  return DICAS[dia % DICAS.length]
}

export function SqlJourneyPage() {
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [concluidas, setConcluidas] = useState(getConcluidas)
  const [stats, setStats] = useState<LearnerStats>({ xp: 0, streak: 0, hearts: 5, dailyGoal: 20, dailyXp: 0 })
  const [journey, setJourney] = useState(sqlJourney)

  useEffect(() => {
    if(hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [hash, journey])

  useEffect(() => {
    void syncProgressFromSupabase().then(setConcluidas)
    void getLearnerStats().then(setStats)
    void getJourney('sql').then(setJourney)
  }, [])

  const todasLicoes = journey.flatMap((m) => m.lessons)
  const atual = todasLicoes.find((l) => !concluidas.includes(l.id))
  const feitas = todasLicoes.filter((l) => concluidas.includes(l.id)).length
  const missoes = [
    { titulo: `Ganhe ${stats.dailyGoal} XP`, valor: stats.dailyXp, total: stats.dailyGoal, Icone: Zap },
    { titulo: 'Faça 1 lição hoje', valor: stats.dailyXp > 0 ? 1 : 0, total: 1, Icone: Target },
    { titulo: 'Mantenha a sequência', valor: stats.streak > 0 && stats.dailyXp > 0 ? 1 : 0, total: 1, Icone: Flame },
  ]

  function getStatus(lessonId: string): LessonStatus {
    if(concluidas.includes(lessonId)) return 'completed'
    if(lessonId === atual?.id) return atual.available ? 'current' : 'soon'
    return 'locked'
  }

  const dica = dicaDoDia()
  const abrirLicao = (id: string) => navigate(`/journeys/sql/leasson/${id}`)

  return (
    <div className={styles.page}>
      <SiteHeader />

      <div className={styles.layout}>
        <main className={styles.main}>
          <h1 className="sr-only">Trilha de SQL</h1>

          <section className={styles.hero} aria-label="Continue de onde parou">
            <div className={styles.heroCappy}>
              <Cappy humor="espiando" tamanho={110} borda={false} />
            </div>
            <div className={styles.heroCard}>
              <div className={styles.heroTexto}>
                <p>{atual ? (feitas === 0 ? 'Comece por aqui' : 'Continue de onde parou') : 'Trilha concluída!'}</p>
                <h2>{atual ? atual.title : 'Você fez todas as lições'}</h2>
              </div>
              {atual?.available && (
                <button type="button" className={styles.heroBotao} onClick={() => abrirLicao(atual.id)}>
                  {feitas === 0 ? 'Começar' : 'Continuar'}
                </button>
              )}
              <div
                className={styles.heroBarra}
                role="progressbar"
                aria-label="Lições concluídas na trilha"
                aria-valuenow={feitas}
                aria-valuemin={0}
                aria-valuemax={todasLicoes.length}
                title={`${feitas} de ${todasLicoes.length} lições`}
              >
                <span style={{ width: `${(feitas / todasLicoes.length) * 100}%` }} />
              </div>
            </div>
          </section>

          {journey.map((mod, i) => (
            <ModuleSection
              key={mod.id}
              module={mod}
              number={i + 1}
              firstLessonIndex={journey.slice(0, i).reduce((total, m) => total + m.lessons.length, 0)}
              getStatus={getStatus}
              onStartLesson={abrirLicao}
            />
          ))}
        </main>

        <aside className={styles.rail} aria-label="Seu dia">
          <section className={styles.card}>
            <div className={styles.sequencia}>
              <Flame size={34} fill="currentColor" aria-hidden="true" />
              <div>
                <strong>{stats.streak} {stats.streak === 1 ? 'dia' : 'dias'} seguidos</strong>
                <p>{stats.dailyXp > 0 ? 'Você já estudou hoje.' : 'Faça uma lição para não perder a sequência.'}</p>
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <h2>Missões do dia</h2>
            <ul className={styles.missoes}>
              {missoes.map((missao) => {
                const pronta = missao.valor >= missao.total

                return (
                  <li key={missao.titulo} className={pronta ? styles.pronta : ''}>
                    <missao.Icone size={26} aria-hidden="true" />
                    <div>
                      <strong>{missao.titulo}</strong>
                      <div
                        className={styles.meta}
                        role="progressbar"
                        aria-label={missao.titulo}
                        aria-valuenow={Math.min(missao.valor, missao.total)}
                        aria-valuemin={0}
                        aria-valuemax={missao.total}
                      >
                        <span style={{ width: `${Math.min(100, (missao.valor / missao.total) * 100)}%` }} />
                      </div>
                    </div>
                    <span className={styles.missaoConta}>{Math.min(missao.valor, missao.total)}/{missao.total}</span>
                  </li>
                )
              })}
            </ul>
          </section>


          {dica && (
            <section className={`${styles.card} ${styles.dica}`}>
              <img src={cappyOculos} alt="" draggable={false} />
              <div>
                <h2>Dica do dia</h2>
                <p>{formatar(dica.texto)}</p>
                <Link to={`/teoria/${dica.moduloId}`}>Ver na teoria</Link>
              </div>
            </section>
          )}
        </aside>
      </div>

      <SiteFooter />
    </div>
  )
}