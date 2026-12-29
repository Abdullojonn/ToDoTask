import { useCallback } from 'react'
import { Link } from 'react-router'
import { getUsers } from '../../features/users/api'
import type { UserSummary } from '../../features/users/types'
import { useApi, useCurrentUser } from '../../shared/api/context'
import { useAsyncList } from '../../shared/hooks/useAsyncList'
import { plural } from '../../shared/plural'
import './admin.css'

export function AdminUsersPage() {
  const api = useApi()
  const user = useCurrentUser()
  const load = useCallback((signal: AbortSignal) => getUsers(api, signal), [api])
  const { items: users, failed, reload } = useAsyncList<UserSummary>(load)

  if (user.role !== 'Admin') {
    return <section className="admin">
      <div className="empty">
        <strong>Доступ закрыт</strong>
        <p>Раздел доступен только администраторам.</p>
        <Link className="btn-link" to="/">К моим проектам</Link>
      </div>
    </section>
  }

  return <section className="admin">
    <div className="page-head">
      <div>
        <h1>Пользователи</h1>
        <p className="sub">
          {users
            ? `${users.length} ${plural(users.length, 'человек', 'человека', 'человек')} зарегистрировано`
            : 'Загрузка'}
        </p>
      </div>
    </div>

    {failed ? <div className="empty">
      <strong>Не удалось загрузить пользователей</strong>
      <button className="ghost" onClick={reload}>Повторить</button>
    </div> : !users ? <div>
      {[0, 1, 2, 3].map(n => <div className="skeleton row-ph" key={n} />)}
    </div> : <div className="table-wrap">
      <table>
        <thead>
          <tr><th>#</th><th>Пользователь</th><th>Роль</th></tr>
        </thead>
        <tbody>
          {users.map(item => <tr key={item.id}>
            <td className="dim num">{item.id}</td>
            <td>
              <span className="av">{item.name.charAt(0).toUpperCase()}</span>
              {item.lastName ? `${item.name} ${item.lastName}` : item.name}
              {item.id === user.userId && <span className="note">это вы</span>}
            </td>
            <td>
              <span className={item.role === 'Admin' ? 'tag accent' : 'tag'}>
                {item.role === 'Admin' ? 'администратор' : 'пользователь'}
              </span>
            </td>
          </tr>)}
        </tbody>
      </table>
    </div>}
  </section>
}
