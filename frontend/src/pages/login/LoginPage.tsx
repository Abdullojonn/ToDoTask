import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { login } from '../../features/auth/api'
import type { Session } from '../../features/auth/types'
import { ApiError } from '../../shared/api/client'
import { IconAlert, IconCheckCheck, IconLock, IconUser } from '../../shared/ui/icons'
import { Showcase } from './Showcase'
import './auth.css'

export function LoginPage({ onLogin, expired }: {
  onLogin: (session: Session, remember: boolean) => void
  expired: boolean
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(expired ? 'Сессия истекла, войдите снова' : '')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const remember = data.get('remember') === 'on'
    setBusy(true)
    setError('')
    try {
      const session = await login(String(data.get('name')).trim(), String(data.get('password')))
      onLogin(session, remember)
    } catch (e) {
      setError(e instanceof ApiError && [400, 401, 409].includes(e.status)
        ? 'Неверное имя пользователя или пароль'
        : 'Не удалось войти, попробуйте ещё раз')
    } finally {
      setBusy(false)
    }
  }

  return <div className="auth">
    <Showcase />
    <div className="form-side">
      <div className="box">
        <span className="mark"><IconCheckCheck size={54} strokeWidth={2.6} /></span>
        <h1>С возвращением!</h1>
        <p className="lede">Войдите в свой аккаунт.</p>

        <form onSubmit={submit}>
          <label>Имя пользователя
            <span className="inp">
              <IconUser size={24} strokeWidth={1.8} />
              <input name="name" autoComplete="username" required maxLength={100}
                placeholder="Введите имя пользователя" />
            </span>
          </label>

          <label>Пароль
            <span className="inp">
              <IconLock size={24} strokeWidth={1.8} />
              <input name="password" type="password" autoComplete="current-password" required
                maxLength={50} placeholder="Введите пароль" />
            </span>
          </label>

          <div className="remember">
            <label>
              <input type="checkbox" name="remember" defaultChecked />
              Запомнить меня
            </label>
          </div>

          {error && <p role="alert"><IconAlert size={20} />{error}</p>}

          <button className="primary" disabled={busy}>{busy ? 'Входим…' : 'Войти'}</button>
        </form>

        <p className="switch">Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
      </div>
    </div>
  </div>
}
