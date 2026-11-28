import { LogOut, X } from 'lucide-react'
import { type FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import cappyJoinha from '@/assets/cappy/cappy-joinha.png'
import { getCurrentUser, signIn, signOut, signUp } from '@/services/auth'
import { isSupabaseConfigured } from '@/services/supabase'

import styles from './auth.module.scss'

export function AuthPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    void getCurrentUser().then((user) => setUserEmail(user?.email ?? null))
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')
    setIsSubmitting(true)

    const result = mode === 'signin'
      ? await signIn({ email, password })
      : await signUp({ email, password, displayName })

    setIsSubmitting(false)

    if(result.error) {
      setError(result.error)
      return
    }

    if(mode === 'signup') {
      setMessage('Conta criada. Agora é só entrar.')
      setMode('signin')
      return
    }

    navigate('/journeys/sql')
  }

  async function handleSignOut() {
    await signOut()
    setUserEmail(null)
    setMessage('Você saiu da sua conta.')
  }

  return (
    <main className={styles.page}>
      <Link to="/journeys/sql" className={styles.fechar} aria-label="Voltar para a trilha">
        <X size={26} />
      </Link>

      <section className={styles.cartao}>
        <img className={styles.cappy} src={cappyJoinha} alt="" draggable={false} />

        {userEmail ? (
          <>
            <h1>Olá, {userEmail.split('@')[0]}!</h1>
            <p className={styles.sub}>Você está conectado. Seu progresso fica salvo na sua conta.</p>
            <Link to="/journeys/sql" className={styles.primaryButton}>Continuar aprendendo</Link>
            <button type="button" className={styles.secondaryButton} onClick={handleSignOut}>
              <LogOut size={17} aria-hidden="true" /> Sair da conta
            </button>
            {message && <p className={styles.success} role="status">{message}</p>}
          </>
        ) : (
          <>
            <h1>{mode === 'signin' ? 'Entrar' : 'Criar conta'}</h1>
            <p className={styles.sub}>
              {mode === 'signin'
                ? 'Entre para salvar seu progresso e continuar de qualquer lugar.'
                : 'Crie sua conta para guardar XP, sequência e lições feitas.'}
            </p>

            {!isSupabaseConfigured && (
              <p className={styles.localNotice}>
                O login está desativado nesta versão. Você pode usar o Cappyo sem conta e o progresso fica salvo neste navegador.
              </p>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              {mode === 'signup' && (
                <label>
                  Nome
                  <input required value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Como quer ser chamado?" autoComplete="name" />
                </label>
              )}
              <label>
                E-mail
                <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" autoComplete="email" />
              </label>
              <label>
                Senha
                <input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="No mínimo 6 caracteres" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} />
              </label>
              {error && <p className={styles.error} role="alert">{error}</p>}
              {message && <p className={styles.success} role="status">{message}</p>}
              <button type="submit" className={styles.primaryButton} disabled={isSubmitting || !isSupabaseConfigured}>
                {isSubmitting ? 'Aguarde...' : mode === 'signin' ? 'Entrar' : 'Criar conta'}
              </button>
            </form>

            <button
              type="button"
              className={styles.modeButton}
              onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setMessage('') }}
            >
              {mode === 'signin' ? 'Ainda não tem conta? Criar conta' : 'Já tem conta? Entrar'}
            </button>
            <Link to="/journeys/sql" className={styles.guestLink}>Continuar sem conta</Link>
          </>
        )}
      </section>
    </main>
  )
}