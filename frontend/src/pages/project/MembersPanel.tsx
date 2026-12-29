import { useCallback, useState } from 'react'
import { getUsers } from '../../features/users/api'
import type { UserSummary } from '../../features/users/types'
import { useProjectMembers } from '../../features/projects/useProjectMembers'
import { useApi, useCurrentUser } from '../../shared/api/context'
import { useAsyncList } from '../../shared/hooks/useAsyncList'
import { Modal } from '../../shared/ui/Modal'
import { IconAlert, IconMinus, IconPlus, IconSearch } from '../../shared/ui/icons'

function fullName(user: { name: string, lastName: string | null }) {
  return user.lastName ? `${user.name} ${user.lastName}` : user.name
}

export function MembersPanel({ projectId, ownerId }: { projectId: number, ownerId: number }) {
  const user = useCurrentUser()
  const { members, failed, busyId, reload, add, remove } = useProjectMembers(projectId)
  const [adding, setAdding] = useState(false)
  const canManage = ownerId === user.userId || user.role === 'Admin'

  return <aside className="members">
    <div className="members-head">
      <h2>Участники</h2>
      {members && <span className="count num">{members.length}</span>}
    </div>

    {failed ? <div className="members-note">
      <p role="alert"><IconAlert size={13} />Не удалось загрузить</p>
      <button className="ghost" onClick={reload}>Повторить</button>
    </div> : !members ? <div>
      {[0, 1].map(n => <div className="skeleton member-ph" key={n} />)}
    </div> : <>
      <ul className="members-list">
        {members.map(member => <li key={member.id}>
          <span className="avatar">{member.name.charAt(0)}</span>
          <span className="who">
            <b>{fullName(member)}</b>
            <em>{member.id === ownerId ? 'владелец' : member.role === 'Admin' ? 'администратор' : 'участник'}</em>
          </span>
          {canManage && member.id !== ownerId && <span className="tools">
            <button className="icon danger" title="Убрать из проекта"
              disabled={busyId === member.id} onClick={() => remove(member.id)}><IconMinus /></button>
          </span>}
        </li>)}
      </ul>

      {canManage && <button className="members-add" onClick={() => setAdding(true)}>
        <IconPlus size={13} />Добавить
      </button>}
    </>}

    {adding && members && <AddMemberDialog
      members={members}
      busyId={busyId}
      onAdd={add}
      onClose={() => setAdding(false)}
    />}
  </aside>
}

function AddMemberDialog({ members, busyId, onAdd, onClose }: {
  members: UserSummary[]
  busyId?: number
  onAdd: (user: UserSummary) => Promise<void>
  onClose: () => void
}) {
  const api = useApi()
  const load = useCallback((signal: AbortSignal) => getUsers(api, signal), [api])
  const { items: users, failed } = useAsyncList<UserSummary>(load)
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  const taken = new Set(members.map(member => member.id))
  const candidates = users
    ?.filter(candidate => !taken.has(candidate.id))
    .filter(candidate => fullName(candidate).toLowerCase().includes(query.trim().toLowerCase()))

  async function pick(candidate: UserSummary) {
    setError('')
    try {
      await onAdd(candidate)
    } catch {
      setError(`Не удалось добавить ${candidate.name}`)
    }
  }

  return <Modal title="Добавить участника" subtitle="Человек получит доступ ко всем задачам проекта" onClose={onClose}>
    <div className="pad">
      <div className="field">
        <IconSearch size={14} />
        <input placeholder="Поиск по имени" value={query} autoFocus
          onChange={event => setQuery(event.target.value)} />
      </div>
      {error && <p role="alert" style={{ marginTop: 10 }}><IconAlert size={13} />{error}</p>}
    </div>

    <div className="scroll">
      {failed ? <p className="pick-empty">Не удалось загрузить список пользователей</p>
        : !candidates ? <div>{[0, 1, 2].map(n => <div className="skeleton member-ph" key={n} />)}</div>
        : candidates.length === 0 ? <p className="pick-empty">
          {query ? 'Никого не нашлось' : 'Все пользователи уже в проекте'}
        </p>
        : <ul className="pick-list">
          {candidates.map(candidate => <li key={candidate.id}>
            <span className="avatar">{candidate.name.charAt(0)}</span>
            <span className="who">
              <b>{fullName(candidate)}</b>
              <em>{candidate.role === 'Admin' ? 'администратор' : 'пользователь'}</em>
            </span>
            <button className="ghost" disabled={busyId === candidate.id}
              onClick={() => pick(candidate)}>{busyId === candidate.id ? '…' : 'Добавить'}</button>
          </li>)}
        </ul>}
    </div>
  </Modal>
}
