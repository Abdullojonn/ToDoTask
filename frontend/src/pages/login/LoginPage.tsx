import { useState, type FormEvent } from 'react'
import { login } from '../../features/auth/api'
import { ApiError } from '../../shared/api/client'
import './login.css'

export function LoginPage({ onLogin, expired }: { onLogin: (token: string) => void, expired: boolean }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(expired ? 'Сессия истекла. Войдите снова.' : '')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      const token = await login(String(data.get('name')).trim(), String(data.get('password')))
      onLogin(token)
    } catch (e) {
      setError(e instanceof ApiError && [400, 401, 409].includes(e.status)
        ? 'Проверьте имя пользователя и пароль.'
        : 'Не удалось войти. Попробуйте ещё раз.')
    } finally {
      setBusy(false)
    }
  }

  return <main className="login">
    <form className="panel" onSubmit={submit}>
      <h1>Вход в ToDo</h1>
      <p>Войдите, чтобы открыть свои проекты.</p>
      <label>Имя пользователя
        <input name="name" autoComplete="username" required maxLength={100} />
        </label>
      <label>Пароль
        <input name="password" type="password" autoComplete="current-password" required />
        </label>
      {error && <p role="alert">{error}</p>}
      <button disabled={busy}>{busy ? 'Входим…' : 'Войти →'}</button>
    </form>
  </main>
}
