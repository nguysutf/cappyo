import { Check } from 'lucide-react'
import { Fragment, useEffect, useState, type ReactNode } from 'react'

import cappyDuvida from '@/assets/cappy/cappy-duvida.png'
import cappyOculos from '@/assets/cappy/cappy-oculos.png'
import { ResultPanel } from '@/components/leasson/exercises/CodeWriting/components/result-panel'
import { getSampleDatabase } from '@/data/sampleDatabases'
import type { ModuleTheory, TheoryBlock } from '@/data/theory'
import { executeSql } from '@/services/sqlDatabase'
import type { ExecutionResult } from '@/types/database'

import styles from './TheoryContent.module.scss'

export function formatar(texto: string): ReactNode[] {
  return texto.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((parte, i) => {
    if(parte.startsWith('**')) return <strong key={i}>{parte.slice(2, -2)}</strong>
    if(parte.startsWith('`')) return <code key={i} className={styles.inlineCode}>{parte.slice(1, -1)}</code>
    return <Fragment key={i}>{parte}</Fragment>
  })
}

function Exemplo({ block }: { block: Extract<TheoryBlock, { type: 'example' }> }) {
  const [resultado, setResultado] = useState<ExecutionResult | null>(null)
  const banco = getSampleDatabase(block.databaseId)

  useEffect(() => {
    void executeSql(block.sql, banco.schema).then(setResultado)
  }, [block.sql, banco.schema])

  return (
    <figure className={styles.exemplo}>
      <div className={styles.codigoTopo}>
        <span>SQL</span>
        <span>banco: {banco.name}</span>
      </div>
      <pre className={styles.codigo}><code>{block.sql}</code></pre>
      <ResultPanel result={resultado} />
      {block.caption && <figcaption>{formatar(block.caption)}</figcaption>}
    </figure>
  )
}

function Bloco({ block }: { block: TheoryBlock }) {
  if(block.type === 'text') return <p className={styles.texto}>{formatar(block.text)}</p>
  if(block.type === 'example') return <Exemplo block={block} />

  if(block.tone === 'dica') {
    return (
      <aside className={styles.dica}>
        <img src={cappyOculos} alt="" draggable={false} />
        <div className={styles.balao}>
          <strong>Dica do Cappy</strong>
          <p>{formatar(block.text)}</p>
        </div>
      </aside>
    )
  }

  return (
    <aside className={`${styles.dica} ${styles.atencao}`}>
      <img src={cappyDuvida} alt="" draggable={false} />
      <div className={styles.balao}>
        <strong>Cuidado com isso</strong>
        <p>{formatar(block.text)}</p>
      </div>
    </aside>
  )
}

interface TheoryContentProps {
  theory: ModuleTheory
  headingLevel?: 2 | 3
}

export function TheoryContent({ theory, headingLevel = 2 }: TheoryContentProps) {
  const Titulo = headingLevel === 2 ? 'h2' : 'h3'

  return (
    <div className={styles.conteudo}>
      {theory.sections.map((secao, i) => (
        <section key={secao.title} className={styles.secao}>
          <Titulo>
            <span className={styles.numero} aria-hidden="true">{i + 1}</span>
            {secao.title}
          </Titulo>
          {secao.blocks.map((block, i) => <Bloco key={i} block={block} />)}
        </section>
      ))}

      <section className={styles.resumo}>
        <Titulo>O que você aprendeu</Titulo>
        <ul>
          {theory.summary.map((item) => (
            <li key={item}>
              <Check size={18} strokeWidth={3} aria-hidden="true" />
              <span>{formatar(item)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}