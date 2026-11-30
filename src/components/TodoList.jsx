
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

    // Todo Statistics
    const totalTasks = todos.length;

    const completedTasks = todos.filter(
        (todo) => todo.completed
    ).length;

    const pendingTasks = todos.filter(
        (todo) => !todo.completed
    ).length;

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

            {/* Display Todo List */}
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

            {/* Todo Summary */}
            <h2>Task Summary</h2>

            <p>Total Tasks: {totalTasks}</p>

            <p>Completed Tasks: {completedTasks}</p>

            <p>Pending Tasks: {pendingTasks}</p>

        </div>
    );
}

export default TodoList;
