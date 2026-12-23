import { useProjects } from '../../features/projects/useProjects'
import './projects.css'

export function ProjectsPage() {
  const { projects, failed, retry } = useProjects()

  return <main className="projects">
    <h1>Мои проекты</h1>
    {failed ? <>
      <p role="alert">Не удалось загрузить проекты.</p>
      <button onClick={retry}>Повторить</button>
    </> : !projects ? <p role="status">Загружаем проекты…</p>
      : projects.length === 0 ? <p>У вас пока нет проектов.</p>
      : <ul>{projects.map(project => <li className="panel" key={project.id}>
        <h2>{project.title}</h2>
        {project.description && <p>{project.description}</p>}
        <time dateTime={project.createdAt}>Создан {new Date(project.createdAt).toLocaleDateString('ru-RU')}</time>
      </li>)}</ul>}
  </main>
}
