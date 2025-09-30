import { useState, useEffect} from 'react'
import Toolbar from './components/toolbar';
import TodoItem from './components/todo-item';



function App() {
  const [todos, setTodos] = useState(() => {
    const storageData = JSON.parse(localStorage.getItem('todos')) ?? []
    return storageData;
  });
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  return (
    <div className='app box'>
      <Toolbar
        todos={todos}
        setTodos={setTodos}
        newTodo={newTodo}
        setNewTodo={setNewTodo}
      />

      <div className='columns'>
        <section className='column tasks box'>
          <h2 className='colTitle'>Task list</h2>
          <ul className='list taskList'>
            {todos.length === 0 ? (
              <h1 id='noTodo'>no todo</h1>
            ) : (
              todos.map(todo =>
                <TodoItem
                  todo={todo}
                  key={todo.id}
                  todos={todos}
                  setTodos={setTodos}
                />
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
