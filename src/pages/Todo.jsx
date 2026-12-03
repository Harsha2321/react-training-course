import { useState } from "react";
export default function Todo() {
  const [tasks, setTasks] = useState("");
  const [TodoTasks, setTodoTasks] = useState([]);

  const handleAddTask = () => {
    if (tasks.trim() == "") {
      alert("Please enter a task");
      return;
    }
    const newTask = {
      id: Date.now(),
      text: tasks,
      completed: false
    };

    setTodoTasks([...TodoTasks, newTask]);
    setTasks("");
    alert("Task added Succesfully!");
    return;
  }
  const handleCompleteTask =(id)=>{
    setTodoTasks(TodoTasks.map((items)=>
    items.id === id ? {
      ...items, completed: !items.completed
    } : items
    ))
  }
const handleDeleteTask = (id, text) => {
  setTodoTasks(
    TodoTasks.filter((item) => item.id !== id)
  );
alert("Task-" + text + " Deleted Successfully!");
      return;
};
const totalTasks = TodoTasks.length;

const completedTasks = TodoTasks.filter(
  (item) => item.completed
).length;

const pendingTasks = TodoTasks.filter(
  (item) => !item.completed
).length;


  return (
    <div className="todo-list-container">
      <h2>My Todo List</h2>
      {/*Input field */}
      <div className="todo-input-container" >
        <input type="text"
          placeholder="Enter a New Task Here"
          value={tasks}
          onChange={(e) => setTasks(e.target.value)}
        />
        <button className="add-todo-button" onClick={handleAddTask}>Add To Todo List</button>
        {/* <p>Your task: {tasks}</p> */}
      </div>

      {/* Todo List items */}
      <div className="todo-items-container">
        <h3>My Task List</h3>
        <div className="task-list">
          {TodoTasks.map((item) => (
          <div className="task-item" key={item.id}>
<input
        type="checkbox"
        checked={item.completed}
        onChange={() => handleCompleteTask(item.id)}
      />

      <p
        style={{
          textDecoration: item.completed
            ? "line-through"
            : "none"
        }}
      >
        {item.text}
      </p>
      <button onClick={() => handleDeleteTask(item.id, item.text)}>
        Delete
      </button>
        </div>
          )
)}
        </div>
      </div>
      {/* Todo Statistics */}
      <div className="todo-stats">
        <p>Pending Tasks: {pendingTasks}</p>
        <p>Completed Tasks: {completedTasks}</p>
        <p>Total Tasks: {totalTasks}</p>
      </div>
    </div>
  )
}
