
import React from 'react';

function TodoList({ todos, toggleTask, deleteTask }) {

    return (
        <div className="todo-list">

            {todos.length === 0 ? (
                <p>No tasks available. Add a task!</p>
            ) : (

                todos.map((todo) => (

                    <div className="todo-item" key={todo.id}>

                        <div className="task-details">

                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTask(todo.id)}
                            />

                            <span className={
                                todo.completed ? 'completed' : ''
                            }>
                                {todo.text}
                            </span>

                        </div>

                        <button
                            className="delete-btn"
                            onClick={() => deleteTask(todo.id)}
                        >
                            Delete
                        </button>

                    </div>

                ))

            )}

        </div>
    );
}

export default TodoList;
