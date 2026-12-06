import { useEffect, useRef, useState } from "react"

export default function TodoList() {

    var [todo, setTodo] = useState({
        name: '',
        completed: false
    });
    var [todos, setTodos] = useState([]);
    var inputRef = useRef();

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    function formSubmitHandler(e) {
        e.preventDefault();
        if (todo.name.trim() === '') {
            alert('Input should not be empty')
            return;
        }
        setTodos([
            ...todos,
            {
                id: todos.length + 1,
                todo: todo.name,
                completed: todo.completed
            }
        ]);
        setTodo({ name: '', completed: false });
        inputRef.current.focus();
    }

    function deleteTodoHandler(e) {
        var newTodos = todos.filter(todo => todo.id != e.currentTarget.dataset.id);
        setTodos(newTodos)
    }

    function toggleCompleteHandler(e) {
        var id = Number(e.currentTarget.dataset.id);
        var checked = e.target.checked;

        var updatedTodo = todos.map(todo => (
            todo.id === id ? {...todo, completed: checked} : todo
        ));

        setTodos(updatedTodo);
    }

    return (
        <div className="assignment-section">
            <h1>Assignment - 2</h1>
            <h2>Todo List Application</h2>

            <div className="todo-form-section section-wrapper">
                <form className="form-section" onSubmit={formSubmitHandler}>
                    <input type="text"
                        name='name'
                        ref={inputRef}
                        value={todo.name}
                        placeholder="Enter your todo..."
                        onChange={e => setTodo({ ...todo, [e.target.name]: e.target.value })}
                    />
                    <input type="checkbox"
                        checked={todo.completed}
                        name='completed'
                        onChange={e => setTodo({ ...todo, [e.target.name]: e.target.checked })}
                    />
                    <input type="submit" value='Add Task' />
                </form>
            </div>

            <div className="section-wrapper stats">
                <div className="wrapper">
                    <p>Total Todos : <span>{todos.length}</span></p>
                </div>
                <div className="wrapper">
                    <p>Pending Todos : <span>{todos.filter(todo => !todo.completed).length}</span></p>
                </div>
                <div className="wrapper">
                    <p>Completed Todos : <span>{todos.filter(todo => todo.completed).length}</span></p>
                </div>
            </div>

            <div className="section-wrapper todos">
                {todos.length > 0 ? <h3>Todos</h3> : ''}
                {todos.map(todo => (
                    <div key={todo.id} className="todo-wrapper">
                        <input type="checkbox"
                            data-id={todo.id}
                            checked={todo.completed}
                            onChange={toggleCompleteHandler}
                        />
                        <p>{todo.todo}</p>
                        <button onClick={deleteTodoHandler} data-id={todo.id}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    )
}