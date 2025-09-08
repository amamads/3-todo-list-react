import { useState } from 'react'
import './App.css'

function TodoItem({ todo: { id, text }, onDelete }) {
  return (
    <li className="item" id={id} draggable="true">
      <p className="itemText">{text}</p>
      <div className="btns">
        <button className="removeBtn" onClick={onDelete}>❌</button>
        <button className="editBtn">✏️</button>
      </div>
    </li>
  )
}

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  function addTodo(e) {
    if (!newTodo.trim()) {
      e.target.previousElementSibling.value = ''
      return alert('enter value')
    }

    const id = crypto.randomUUID().slice(-6);
    const todo = { id: id, text: newTodo };
    setTodos([...todos, todo])
    setNewTodo('');
    // *______ clear input search value ______*
    e.target.previousElementSibling.value = ''
  }

  function remvoeItem(e){
    const id = e.target.closest('.item').id
    setTodos(todos.filter(todo => todo.id !== id))
  }
  return (
    <div className='app box'>

      <div className='toolbar'>
        <input
          type="text"
          id='addInput'
          className='box'
          placeholder='add new todo'
          spellCheck='false'
          onChange={e => setNewTodo(e.target.value)}
        />
        <button
          id='addBtn'
          className='box toolBtn'
          onClick={addTodo}
        >
          {console.log(todos)}
          add
        </button>
      </div>

      <div className='columns'>
        <section className='column tasks box'>
          <h2 className='colTitle'>Task list</h2>
          <ul className='list taskList'>
            {todos.length === 0 ? (
              <h1 id='noTodo'>no todo</h1>
            ) : (
              todos.map(e =>
                <TodoItem todo={e} key={e.id} onDelete={remvoeItem}/>
              )
            )}
          </ul>
          <p className="tip">Todo list</p>
        </section>
      </div>
    </div>
  )
}

export default App
