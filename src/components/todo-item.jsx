import { useState, useRef } from 'react'

function TodoItem({ todo: { id, text }, todos, setTodos }) {

    const [editing, setEditing] = useState(false);

    const editInputEl = useRef()
    const todoTextEl = useRef()

    const originText = useRef();

    function remvoeItem(e) {
        const id = e.target.closest('.item').id
        setTodos(todos.filter(todo => todo.id !== id))
    }

    function editEvent(e) {
        if (editing) {
            const editedText = editInputEl.current.value;
            setTodos(prev => {
                const todoIndex = prev.findIndex(todo => todo.id === id);
                prev[todoIndex].text = editedText;
                return prev
            })
            setEditing(false)
        } else {
            originText.current = todoTextEl.current.textContent;
            setEditing(true)
            setTimeout(e => {
                editInputEl.current.value = originText.current;
                editInputEl.current.focus();
            }, 100)
        }
    }

    function cancelEdit() {
        setEditing(false);
        todoTextEl.textContent = originText.current;
    }


    return (
        <li className="item" id={id} draggable="true">
            {editing ? (
                <input className='editInput' ref={editInputEl} />
            ) : (
                <p className="itemText" ref={todoTextEl}>{text}</p>
            )}
            <div className="btns">
                <button className="removeBtn" onClick={editing ? cancelEdit : remvoeItem}>❌</button>
                <button className="editBtn" onClick={editEvent}>{editing ? '✅' : '✏️'}</button>
            </div>
        </li>
    )
}

export default TodoItem