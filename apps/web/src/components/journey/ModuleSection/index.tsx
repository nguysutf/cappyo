import { BookOpen, PlayCircle, X } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import type { Module } from '@/data/sqlJourney'

import { LessonNode, type LessonStatus } from '../LessonNode'
import styles from './ModuleSection.module.scss'

interface ModuleSectionProps {
  module: Module
  number: number
  /** posição da primeira lição deste módulo na trilha toda (o zigue-zague continua entre módulos) */
  firstLessonIndex: number
  getStatus: (lessonId: string) => LessonStatus
  onStartLesson: (lessonId: string) => void
}

// Zigue-zague do caminho, como no Duolingo
const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56]

interface Trecho {
  d: string
  feito: boolean
}

/**
 * Mede a posição de cada botão de lição e desenha curvas ligando um ao outro.
 * O trecho fica sólido quando a lição de cima já foi concluída.
 */
function useCaminho(chave: string) {
  const ref = useRef<HTMLOListElement>(null)
  const [trechos, setTrechos] = useState<Trecho[]>([])

  useLayoutEffect(() => {
    const lista = ref.current

    if(!lista) return

    const medir = () => {
      const base = lista.getBoundingClientRect()
      const itens = Array.from(lista.querySelectorAll<HTMLElement>('[data-no]'))
      const pontos = itens.map((no) => {
        const r = no.getBoundingClientRect()

        return {
          x: r.left + r.width / 2 - base.left,
          y: r.top + r.height / 2 - base.top,
          feito: no.dataset.no === 'completed',
        }
      })

      setTrechos(pontos.slice(1).map((fim, i) => {
        const ini = pontos[i]
        const meio = (ini.y + fim.y) / 2

        return {
          d: `M ${ini.x} ${ini.y} C ${ini.x} ${meio}, ${fim.x} ${meio}, ${fim.x} ${fim.y}`,
          feito: ini.feito && fim.feito,
        }
      }))
    }

    medir()
    const observador = new ResizeObserver(medir)

    observador.observe(lista)

    return () => observador.disconnect()
  }, [chave])

  return { ref, trechos }
}

export function ModuleSection({ module, number, firstLessonIndex, getStatus, onStartLesson }: ModuleSectionProps) {
  const [videoAberto, setVideoAberto] = useState(false)
  const feitas = module.lessons.filter((lesson) => getStatus(lesson.id) === 'completed').length
  const completo = feitas === module.lessons.length
  const offsetDe = (i: number) => OFFSETS[(firstLessonIndex + i) % OFFSETS.length]
  const caminho = useCaminho(module.lessons.map((lesson) => getStatus(lesson.id)).join())

  return (
    <section id={`mod-${module.id}`} className={`${styles.section} ${styles[module.color]} ${completo ? styles.completo : ''}`} aria-labelledby={`titulo-${module.id}`}>
      <header className={`${styles.banner} ${styles[module.color]}`}>
        <div className={styles.texto}>
          <p className={styles.modulo}>Módulo {number}</p>
          <h2 id={`titulo-${module.id}`}>{module.title}</h2>
          <p className={styles.descricao}>{module.description}</p>
        </div>

        <div className={styles.acoes}>
          <Link to={`/teoria/${module.id}`} className={styles.acao} aria-label={`Ler a teoria de ${module.title}`} title="Ler a teoria">
            <BookOpen size={22} aria-hidden="true" />
          </Link>
          {module.videoId && (
            <button
              type="button"
              className={styles.acao}
              onClick={() => setVideoAberto(!videoAberto)}
              aria-expanded={videoAberto}
              aria-label={videoAberto ? 'Fechar videoaula' : `Assistir videoaula de ${module.title}`}
              title={videoAberto ? 'Fechar videoaula' : 'Assistir videoaula'}
            >
              {videoAberto ? <X size={22} aria-hidden="true" /> : <PlayCircle size={22} aria-hidden="true" />}
            </button>
          )}
        </div>

        <p className={styles.contagem}>{feitas} de {module.lessons.length} lições</p>
      </header>

      {videoAberto && module.videoId && (
        <div className={styles.video}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${module.videoId}?cc_load_policy=1&cc_lang_pref=pt&hl=pt-BR`}
            title={`Videoaula do módulo ${number}: ${module.title}`}
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      )}

      <ol className={styles.path} ref={caminho.ref}>
        <svg className={styles.trilha} aria-hidden="true" width="100%" height="100%">
          {caminho.trechos.map((trecho, i) => (
            <path
              key={i}
              d={trecho.d}
              className={trecho.feito ? styles.trechoFeito : styles.trecho}
            />
          ))}
        </svg>

        {module.lessons.map((lesson, i) => (
          <LessonNode
            key={lesson.id}
            index={i + 1}
            title={lesson.title}
            status={getStatus(lesson.id)}
            color={module.color}
            offset={offsetDe(i)}
            golden={completo}
            onStart={() => onStartLesson(lesson.id)}
          />
        ))}
      </ol>
    </section>
  )
}