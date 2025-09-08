import { useState } from 'react'
import './App.css'

function Hello() {
  return <h1>hello</h1>;
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='app box'>
      <div className='toolbar'>
        <input
          type="text"
          id='addInput'
          className='box'
          placeholder='add new todo'
          spellCheck='false'
        />
        <button id='addBtn' className='box toolBtn'>
          add
        </button>
        <button id='clearDone' className='box toolBtn'>
          Clear done
        </button>
        <button id='reset' className='box toolBtn'>
          Reset
        </button>
      </div>

      <div className='columns'>
        <section className='column tasks box'>
          <header className='colHead'>
            <h2 className='colTitle'>Task list</h2>
            <div counter>
              <span className='counterLable'>item:</span>
              <span className='taskCounterValue'>0</span>
            </div>
          </header>
          <ul className='list taskList'></ul>
          <p className="tip">Take the item and darw to the other column</p>
        </section>

        <section className='column done box'>
          <header className='colHead'>
            <h2 className='colTitle'>done list</h2>
            <div counter>
              <span className='counterLable'>item:</span>
              <span className='doneCounterValue'>0</span>
            </div>
          </header>
          <ul className='list doneList'>
            <li class="item" id="52dc86" draggable="true">
              <p class="itemText">fas</p>
              <div class="btns">
                <button class="removeBtn">❌</button>
                <button class="editBtn">✏️</button>
              </div>
            </li>
          </ul>
          <p className="tip"></p>
        </section>
      </div>
    </div>
  )
}

export default App
