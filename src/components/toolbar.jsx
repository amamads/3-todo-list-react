import { useRef, useEffect } from "react";
function Toolbar({todos,setTodos,newTodo,setNewTodo}) {

    const addBtnEl = useRef();
    const addInputEl = useRef();

    // *______ add button click when press Enter ______*
    useEffect(() => {
        window.onkeyup = e => {
            if (e.key === 'Enter') addBtnEl.current.click()
        }
    }, [addBtnEl])

    function addTodo(e) {
        // *______ if it's blur elemetn focus on it  ______*
        if(document.activeElement.id !== 'addInput') addInputEl.current.focus();

        if (!newTodo.trim()) {
            addInputEl.current.value = ''
            return alert('enter value')
        }

        const id = crypto.randomUUID().slice(-6);
        const todo = { id: id, text: newTodo };
        setTodos([...todos, todo])
        setNewTodo('');

        // *______ clear input search value ______*
        addInputEl.current.value = ''
    }
    function reset() {
        localStorage.clear();
        location.reload();
    }
    return (
        <div className='toolbar'>
            <input
                type="text"
                id='addInput'
                className='box'
                placeholder='add new todo'
                spellCheck='false'
                onChange={e => setNewTodo(e.target.value)}
                ref={addInputEl}
            />
            <button
                id='addBtn'
                className='box toolBtn'
                onClick={addTodo}
                ref={addBtnEl}
            >add</button>
            <button id="reset" className="box toolBtn"
                onClick={reset}
            >Reset</button>
        </div>
    )
}

export default Toolbar;