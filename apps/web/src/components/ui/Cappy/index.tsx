import { useEffect, useRef } from 'react'

import chorando from '@/assets/cappy/cappy-chorando.png'
import comemorando from '@/assets/cappy/cappy-comemorando.png'
import dormindo from '@/assets/cappy/cappy-dormindo.png'
import espiando from '@/assets/cappy/cappy-espiando.png'
import formado from '@/assets/cappy/cappy-formado.png'

import styles from './Cappy.module.scss'

export type CappyHumor = 'acertou' | 'errou' | 'concluida' | 'dormindo' | 'espiando'

interface CappyProps {
  humor: CappyHumor
  /** Largura do palco em px. A altura acompanha. */
  tamanho?: number
  className?: string
  /** No modo espiando, mostra a borda roxa de onde ele espia */
  borda?: boolean
}

const imagens: Record<CappyHumor, { src: string; largura: number }> = {
  acertou: { src: comemorando, largura: 0.72 },
  errou: { src: chorando, largura: 0.72 },
  concluida: { src: formado, largura: 0.6 },
  dormindo: { src: dormindo, largura: 0.88 },
  espiando: { src: espiando, largura: 0.86 },
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)

interface Palco {
  ator: HTMLElement
  sombra: HTMLElement
  fx: HTMLElement
  raios: HTMLElement
  palpebras: HTMLElement[]
  escala: number
  timers: number[]
  animacoes: Animation[]
}

function anima(p: Palco, el: Element, k: Keyframe[], o: KeyframeAnimationOptions) {
  const a = el.animate(k, o)

  p.animacoes.push(a)
  return a
}

function particula(
  p: Palco,
  texto: string,
  css: Partial<CSSStyleDeclaration>,
  k: Keyframe[],
  o: KeyframeAnimationOptions,
) {
  const el = document.createElement('span')

  el.className = styles.particula
  el.textContent = texto
  Object.assign(el.style, css)
  p.fx.appendChild(el)
  anima(p, el, k, o).onfinish = () => el.remove()
}

function depois(p: Palco, ms: number, fn: () => void) {
  p.timers.push(window.setTimeout(fn, ms))
}

const cenas: Record<CappyHumor, (p: Palco) => void> = {
  acertou(p) {
    const s = p.escala
    const t = { duration: 1100, easing: 'cubic-bezier(.3,.7,.4,1)' }

    anima(p, p.ator, [
      { transform: 'translateY(0) scale(1,1)' },
      { transform: 'translateY(0) scale(1.14,.82)', offset: 0.18 },
      { transform: `translateY(${-70 * s}px) scale(.9,1.12) rotate(-3deg)`, offset: 0.45 },
      { transform: 'translateY(0) scale(1.16,.84)', offset: 0.66 },
      { transform: `translateY(${-14 * s}px) scale(.97,1.04) rotate(2deg)`, offset: 0.8 },
      { transform: 'translateY(0) scale(1.04,.97)', offset: 0.92 },
      { transform: 'translateY(0) scale(1,1)' },
    ], t)
    anima(p, p.sombra, [
      { transform: 'scaleX(1)', opacity: 1 },
      { transform: 'scaleX(1.15)', offset: 0.18 },
      { transform: 'scaleX(.55)', opacity: 0.5, offset: 0.45 },
      { transform: 'scaleX(1.15)', opacity: 1, offset: 0.66 },
      { transform: 'scaleX(1)' },
    ], t)
    depois(p, 430, () => {
      const cores = ['#facc15', '#7c3aed', '#22c55e', '#f97316', '#ec4899', '#38bdf8']

      for(let i = 0; i < 26; i++) {
        const ang = rnd(-Math.PI * 0.95, -Math.PI * 0.05)
        const v = rnd(70, 150) * s
        const x = Math.cos(ang) * v
        const y = Math.sin(ang) * v

        particula(p, '', {
          width: `${rnd(6, 10) * s}px`,
          height: `${rnd(10, 16) * s}px`,
          background: cores[i % cores.length],
          borderRadius: '2px',
          marginTop: `${-30 * s}px`,
        }, [
          { transform: 'translate(0,0) rotate(0)', opacity: 1 },
          { transform: `translate(${x}px,${y}px) rotate(${rnd(180, 540)}deg)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${x * 1.25}px,${y + 120 * s}px) rotate(${rnd(540, 900)}deg)`, opacity: 0 },
        ], { duration: rnd(1200, 1700), easing: 'cubic-bezier(.2,.8,.4,1)' })
      }
    })
  },

  errou(p) {
    const s = p.escala

    anima(p, p.ator, [
      { transform: 'translateX(0) scale(1,1)' },
      { transform: 'translateX(0) scale(.96,1.03)', offset: 0.12 },
      { transform: `translateX(${-10 * s}px) rotate(-4deg)`, offset: 0.26 },
      { transform: `translateX(${9 * s}px) rotate(3deg)`, offset: 0.4 },
      { transform: `translateX(${-7 * s}px) rotate(-2deg)`, offset: 0.54 },
      { transform: `translateX(${5 * s}px) rotate(1deg)`, offset: 0.68 },
      { transform: 'translateX(0) scale(1.02,.98)', offset: 0.85 },
      { transform: 'translateX(0) scale(1,1)' },
    ], { duration: 900, easing: 'ease-in-out' })
    for(let i = 0; i < 6; i++) {
      const lado = i % 2 ? 1 : -1

      depois(p, 250 + i * 160, () => particula(p, '', {
        width: `${9 * s}px`,
        height: `${13 * s}px`,
        background: '#38bdf8',
        borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
        marginLeft: `${(lado * 34 - 4) * s}px`,
        marginTop: `${6 * s}px`,
      }, [
        { transform: 'translate(0,0) scale(.4)', opacity: 0 },
        { transform: 'translate(0,4px) scale(1)', opacity: 1, offset: 0.2 },
        { transform: `translate(${lado * 10 * s}px,${70 * s}px) scale(.8)`, opacity: 0 },
      ], { duration: 900, easing: 'cubic-bezier(.5,0,.9,.6)' }))
    }
  },

  concluida(p) {
    const s = p.escala

    anima(p, p.raios, [
      { transform: 'scale(0) rotate(0)', opacity: 0 },
      { transform: 'scale(1.1) rotate(60deg)', opacity: 1, offset: 0.35 },
      { transform: 'scale(1) rotate(200deg)', opacity: 1 },
    ], { duration: 3000, easing: 'ease-out', fill: 'forwards' })
    anima(p, p.ator, [
      { transform: 'scale(0) rotate(-200deg)', opacity: 0 },
      { transform: 'scale(1.18) rotate(8deg)', opacity: 1, offset: 0.55 },
      { transform: 'scale(.94) rotate(-3deg)', offset: 0.75 },
      { transform: 'scale(1.03) rotate(1deg)', offset: 0.88 },
      { transform: 'scale(1) rotate(0)' },
    ], { duration: 1000, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'both' })
    anima(p, p.sombra, [
      { transform: 'scaleX(0)' },
      { transform: 'scaleX(1.1)', offset: 0.6 },
      { transform: 'scaleX(1)' },
    ], { duration: 1000 })
    depois(p, 450, () => {
      for(let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2
        const r = rnd(85, 110) * s

        particula(p, '★', {
          color: i % 2 ? '#facc15' : '#a78bfa',
          fontSize: `${rnd(16, 26) * s}px`,
          marginLeft: `${-8 * s}px`,
          marginTop: `${-30 * s}px`,
        }, [
          { transform: 'translate(0,0) scale(0)', opacity: 0 },
          { transform: `translate(${Math.cos(ang) * r}px,${Math.sin(ang) * r}px) scale(1.2) rotate(90deg)`, opacity: 1, offset: 0.6 },
          { transform: `translate(${Math.cos(ang) * r * 1.1}px,${Math.sin(ang) * r * 1.1}px) scale(0) rotate(180deg)`, opacity: 0 },
        ], { duration: 1200, easing: 'ease-out' })
      }
    })
  },

  dormindo(p) {
    const s = p.escala
    const respira = { duration: 3200, iterations: Infinity, easing: 'ease-in-out' }

    anima(p, p.ator, [
      { transform: 'scale(1,1)' },
      { transform: 'scale(1.025,.965) translateY(2px)' },
      { transform: 'scale(1,1)' },
    ], respira)
    anima(p, p.sombra, [
      { transform: 'scaleX(1)' },
      { transform: 'scaleX(1.05)' },
      { transform: 'scaleX(1)' },
    ], respira)
    const z = () => particula(p, 'z', {
      color: '#7c3aed',
      fontWeight: '900',
      fontSize: `${rnd(16, 26) * s}px`,
      marginLeft: `${40 * s}px`,
      marginTop: `${-40 * s}px`,
      textShadow: '0 2px 0 #3b0764',
    }, [
      { transform: 'translate(0,0) scale(.5)', opacity: 0 },
      { transform: `translate(${rnd(8, 18) * s}px,${-30 * s}px) scale(1) rotate(-8deg)`, opacity: 1, offset: 0.3 },
      { transform: `translate(${rnd(28, 48) * s}px,${-95 * s}px) scale(1.25) rotate(10deg)`, opacity: 0 },
    ], { duration: 2600, easing: 'ease-out' })

    z()
    p.timers.push(window.setInterval(z, 1100))
  },

  espiando(p) {
    anima(p, p.ator, [
      { transform: 'translateY(105%)' },
      { transform: 'translateY(105%)', offset: 0.1 },
      { transform: 'translateY(4%)', offset: 0.32 },
      { transform: 'translateY(9%)', offset: 0.4 },
      { transform: 'translateY(6%) rotate(-6deg)', offset: 0.55 },
      { transform: 'translateY(6%) rotate(6deg)', offset: 0.72 },
      { transform: 'translateY(6%) rotate(0)', offset: 0.85 },
      { transform: 'translateY(6%)' },
    ], { duration: 2800, easing: 'cubic-bezier(.3,.8,.4,1)', fill: 'both' })
    const piscar = () => p.palpebras.forEach((el) => anima(p, el, [
      { transform: 'scaleY(0)' },
      { transform: 'scaleY(1.05)', offset: 0.45 },
      { transform: 'scaleY(1.05)', offset: 0.55 },
      { transform: 'scaleY(0)' },
    ], { duration: 220, easing: 'ease-in-out' }))

    depois(p, 2950, piscar)
    depois(p, 3300, piscar)
    depois(p, 3300, () => p.timers.push(window.setInterval(piscar, 3500)))
  },
}

/**
 * Mascote animado. A animação toca ao montar; para repetir,
 * troque a `key` do componente.
 */
export function Cappy({ humor, tamanho = 220, className, borda = true }: CappyProps) {
  const palcoRef = useRef<HTMLDivElement>(null)
  const { src, largura } = imagens[humor]

  useEffect(() => {
    const raiz = palcoRef.current

    if(!raiz) return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const palco: Palco = {
      ator: raiz.querySelector(`.${styles.ator}`)!,
      sombra: raiz.querySelector(`.${styles.sombra}`)!,
      fx: raiz.querySelector(`.${styles.fx}`)!,
      raios: raiz.querySelector(`.${styles.raios}`)!,
      palpebras: Array.from(raiz.querySelectorAll(`.${styles.palpebra}`)),
      escala: tamanho / 220,
      timers: [],
      animacoes: [],
    }

    cenas[humor](palco)

    return () => {
      palco.timers.forEach((t) => {
        clearTimeout(t)
        clearInterval(t)
      })
      palco.animacoes.forEach((a) => a.cancel())
      palco.fx.replaceChildren()
    }
  }, [humor, tamanho])

  return (
    <div
      ref={palcoRef}
      className={`${styles.palco} ${styles[humor]} ${className ?? ''}`}
      style={{ width: tamanho, height: tamanho * 0.95 }}
      aria-hidden="true"
    >
      {humor === 'concluida' && <div className={styles.raios} />}
      <div className={styles.sombra} />
      <div className={styles.ator} style={{ width: `${largura * 100}%` }}>
        <img src={src} alt="" draggable={false} />
        {humor === 'espiando' && (
          <>
            <span className={`${styles.palpebra} ${styles.esquerda}`} />
            <span className={`${styles.palpebra} ${styles.direita}`} />
          </>
        )}
      </div>
      {humor === 'espiando' && borda && <div className={styles.borda} />}
      <div className={styles.fx} />
    </div>
  )
}