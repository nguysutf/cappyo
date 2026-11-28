import { BookOpen, Check } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

import cappyOculos from '@/assets/cappy/cappy-oculos.png'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { formatar } from '@/components/theory/TheoryContent'
import { sqlJourney } from '@/data/sqlJourney'
import { getTheory } from '@/data/theory'

import styles from './Courses.module.scss'

const titulos: Record<string, string> = {
  'sql-basico': 'SELECT, WHERE e ORDER BY na prática',
  'manipulacao': 'INSERT, UPDATE e DELETE na prática',
  'where-avancado': 'AND, OR, NOT, IN, BETWEEN, LIKE e NULL no WHERE',
  'tabelas': 'Criar, alterar e apagar tabelas: CREATE, ALTER e DROP TABLE',
  'join': 'JOIN na prática: INNER JOIN, LEFT JOIN e ON',
}

export function CoursesPage() {
  const navigate = useNavigate()
  const aulas = sqlJourney.filter((mod) => mod.videoId)

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        <header className={styles.intro}>
          <img src={cappyOculos} alt="" draggable={false} />
          <div>
            <h1>Videoaulas</h1>
            <p>Uma aula por módulo da trilha, com legenda. Assista, leia a teoria e depois pratique.</p>
          </div>
        </header>

        <ol className={styles.lista}>
          {aulas.map((mod, i) => {
            const teoria = getTheory(mod.id)
            const titulo = titulos[mod.id] ?? mod.title

            return (
              <li key={mod.id} className={`${styles.aula} ${styles[mod.color]}`}>
                <div className={styles.faixa}>
                  <span>Aula {i + 1} · {mod.title}</span>
                  <h2>{titulo}</h2>
                </div>

                <div className={styles.corpo}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${mod.videoId}?cc_load_policy=1&cc_lang_pref=pt&hl=pt-BR`}
                    title={`Aula ${i + 1}: ${titulo}`}
                    loading="lazy"
                    allow="encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                  />

                  <div className={styles.detalhes}>
                    {teoria ? (
                      <>
                        <h3>Nesta aula você aprende</h3>
                        <ul className={styles.topicos}>
                          {teoria.summary.map((item) => (
                            <li key={item}>
                              <Check size={18} strokeWidth={3} aria-hidden="true" />
                              <span>{formatar(item)}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : <p>{mod.description}</p>}

                    <div className={styles.acoes}>
                      <button type="button" className={styles.praticar} onClick={() => navigate(`/journeys/sql#mod-${mod.id}`)}>
                        Praticar
                      </button>
                      {teoria && (
                        <Link to={`/teoria/${mod.id}`} className={styles.teoria}>
                          <BookOpen size={18} aria-hidden="true" /> Ler a teoria
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </main>
    </div>
  )
}