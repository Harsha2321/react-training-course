
import React from 'react';

function AddTodo({ task, setTask, addTask }) {

    return (
        <div className="input-section">

            <input
                type="text"
                placeholder="Enter your task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={addTask}>
                Add Task
            </button>

        </div>
    );
}

export default AddTodo;
