import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { register } from '../../features/auth/api'
import type { Session } from '../../features/auth/types'
import { ApiError } from '../../shared/api/client'
import { IconAlert, IconCheckCheck, IconLock, IconUser } from '../../shared/ui/icons'
import { Showcase } from '../login/Showcase'
import '../login/auth.css'

export function RegisterPage({ onRegister }: { onRegister: (session: Session) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const password = String(data.get('password'))

    if (password !== String(data.get('repeat'))) {
      setError('Пароли не совпадают')
      return
    }

    setBusy(true)
    setError('')
    try {
      onRegister(await register(
        String(data.get('name')).trim(),
        password,
        String(data.get('lastName')).trim(),
      ))
    } catch (e) {
      setError(e instanceof ApiError && e.serverMessage
        ? e.serverMessage
        : 'Не удалось зарегистрироваться, попробуйте ещё раз')
    } finally {
      setBusy(false)
    }
  }

  return <div className="auth tall">
    <Showcase />
    <div className="form-side">
      <div className="box">
        <span className="mark"><IconCheckCheck size={54} strokeWidth={2.6} /></span>
        <h1>Создайте аккаунт</h1>
        <p className="lede">Это займёт меньше минуты.</p>

        <form onSubmit={submit}>
          <label>Имя пользователя
            <span className="inp">
              <IconUser size={24} strokeWidth={1.8} />
              <input name="name" autoComplete="username" required maxLength={100}
                placeholder="Придумайте имя для входа" />
            </span>
          </label>

          <label>Фамилия <span className="optional">— необязательно</span>
            <span className="inp">
              <IconUser size={24} strokeWidth={1.8} />
              <input name="lastName" autoComplete="family-name" maxLength={100}
                placeholder="Введите фамилию" />
            </span>
          </label>

          <label>Пароль
            <span className="inp">
              <IconLock size={24} strokeWidth={1.8} />
              <input name="password" type="password" autoComplete="new-password" required
                maxLength={50} placeholder="Введите пароль" />
            </span>
          </label>

          <label>Повторите пароль
            <span className="inp">
              <IconLock size={24} strokeWidth={1.8} />
              <input name="repeat" type="password" autoComplete="new-password" required
                maxLength={50} placeholder="Введите пароль ещё раз" />
            </span>
          </label>

          {error && <p role="alert"><IconAlert size={20} />{error}</p>}

          <button className="primary" disabled={busy}>{busy ? 'Создаём…' : 'Зарегистрироваться'}</button>
        </form>

        <p className="switch">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
      </div>
    </div>
  </div>
}
