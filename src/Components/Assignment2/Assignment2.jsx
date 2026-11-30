import { useState } from "react";

export default function PlainTodo() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  };

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));

  // Derived values: recalculated on every render, no extra state needed
  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.done).length;
  const pendingCount = totalCount - completedCount;

  return (
    <div>
      <h1>Todo list</h1>

      <input
        placeholder="Add a task"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTodo()}
      />
      <button onClick={addTodo}>Add</button>

      {/* Task tracker */}
      <div data-testid="task-stats">
        <span data-testid="total-count">Total: {totalCount}</span>
        {" | "}
        <span data-testid="pending-count">Pending: {pendingCount}</span>
        {" | "}
        <span data-testid="completed-count">Completed: {completedCount}</span>
      </div>

      <ul>
        {todos.map((t) => (
          <li key={t.id} data-testid="todo-item">
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
            <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
              {t.text}
            </span>
            <button onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}