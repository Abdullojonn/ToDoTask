import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
      <section id="center">

        <h1>Вход</h1>

        <form>

          <label htmlFor="name">
            Имя
          </label>
          <input type="text" id='name' placeholder='Введите имя' />

          <label htmlFor="pass">
            Пароль
          </label>
          <input id='pass' type="password" placeholder='Введите пароль' />

          <button type='submit'>Отправить</button>
        </form>

      </section>
    </>
  )
}

export default App
