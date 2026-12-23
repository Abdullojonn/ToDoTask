import { useSession } from '../features/auth/useSession'
import { LoginPage } from '../pages/login/LoginPage'
import { ProjectsPage } from '../pages/projects/ProjectsPage'
import { ApiContext } from '../shared/api/context'
import './App.css'

export default function App() {
  const { api, expired, startSession, logout } = useSession()

  return <>
    <header>
      <strong><span>✓</span> ToDo</strong>
      {api && <button onClick={logout}>Выйти</button>}
    </header>
    {api ? (
      <ApiContext.Provider value={api}>
        <ProjectsPage />
      </ApiContext.Provider>
    ) : (
      <LoginPage onLogin={startSession} expired={expired} />
    )}
  </>
}
