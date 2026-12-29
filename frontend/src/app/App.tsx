import { useCallback, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { useSession } from '../features/auth/useSession'
import { AdminProjectsPage } from '../pages/admin/AdminProjectsPage'
import { AdminUsersPage } from '../pages/admin/AdminUsersPage'
import { DashboardPage } from '../pages/dashboard/DashboardPage'
import { TasksPage } from '../pages/dashboard/TasksPage'
import { LoginPage } from '../pages/login/LoginPage'
import { ProjectPage } from '../pages/project/ProjectPage'
import { ProjectsPage } from '../pages/projects/ProjectsPage'
import { RegisterPage } from '../pages/register/RegisterPage'
import { ApiContext, UserContext } from '../shared/api/context'
import { DataVersionContext } from '../shared/dataVersion'
import { Layout } from './Layout'
import './App.css'

export default function App() {
  const { api, user, expired, startSession, logout } = useSession()

  // Счётчик живёт здесь, чтобы его видели и меню, и страницы.
  const [version, setVersion] = useState(0)
  const bump = useCallback(() => setVersion(n => n + 1), [])
  const dataVersion = useMemo(() => ({ version, bump }), [version, bump])

  if (!api || !user) {
    return <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={startSession} expired={expired} />} />
        <Route path="/register" element={<RegisterPage onRegister={startSession} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  }

  return <BrowserRouter>
    <ApiContext.Provider value={api}>
      <UserContext.Provider value={user}>
        <DataVersionContext.Provider value={dataVersion}>
          <Layout user={user} onLogout={logout}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/today" element={<TasksPage view="today" />} />
              <Route path="/upcoming" element={<TasksPage view="upcoming" />} />
              <Route path="/done" element={<TasksPage view="done" />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:projectId" element={<ProjectPage />} />
              <Route path="/admin/projects" element={<AdminProjectsPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </DataVersionContext.Provider>
      </UserContext.Provider>
    </ApiContext.Provider>
  </BrowserRouter>
}
