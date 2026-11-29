
import { useState } from "react";

function TodoList() {

    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    // Handle input change
    const handleInput = (event) => {
        setTask(event.target.value);
    };

    // Add task
    const addTask = () => {

        if (task.trim() === "") {
            alert("Please enter a task!");
            return;
        }

        const newTodo = {
            id: Date.now(),
            text: task,
            completed: false
        };

        setTodos([...todos, newTodo]);
        setTask("");
    };

    // Complete or Pending task
    const toggleTodo = (id) => {

        setTodos(
            todos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    // Delete task
    const deleteTodo = (id) => {

        setTodos(
            todos.filter((todo) => todo.id !== id)
        );
    };

    return (
        <div>
            <h1>My Todo List</h1>

            <input
                type="text"
                placeholder="Enter your task"
                value={task}
                onChange={handleInput}
            />

            <button onClick={addTask}>Add Task</button>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>

                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />

                        <span style={{
                            textDecoration: todo.completed
                                ? "line-through"
                                : "none"
                        }}>
                            {todo.text}
                        </span>

                        <button onClick={() => deleteTodo(todo.id)}>
                            Delete
                        </button>

                    </li>
                ))}
            </ul>

        </div>
    );
}

export default TodoList;
