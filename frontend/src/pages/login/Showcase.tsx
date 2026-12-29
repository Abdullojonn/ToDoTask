import { IconCheck, IconCheckCheck } from '../../shared/ui/icons'

/** Левая, тёмная половина экранов входа: логотип, стопка карточек и обещание. */
export function Showcase() {
  return <div className="show">
    <div className="logo">
      <span className="mark"><IconCheckCheck size={34} strokeWidth={2.6} /></span>
      <b>ToDoTask</b>
    </div>

    <div className="stack">
      <div className="back far" />
      <div className="back near" />
      <div className="preview">
        <div className="top">2 из 3 задач <span>67%</span></div>
        <div className="bar"><i style={{ width: '67%' }} /></div>
        <ul>
          <li className="ok"><i><IconCheck size={15} strokeWidth={2.6} /></i>Завершить проект</li>
          <li className="ok"><i><IconCheck size={15} strokeWidth={2.6} /></i>Подготовить отчёт</li>
          <li><i />Запланировать неделю</li>
        </ul>
      </div>
    </div>

    <div className="pitch">
      <h2>Больше порядка.<br />Меньше стресса.</h2>
      <p>Планируйте дела, управляйте проектами и достигайте целей каждый день.</p>
    </div>
  </div>
}
