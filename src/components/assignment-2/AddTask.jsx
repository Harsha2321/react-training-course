import { useState } from "react";

function AddTask({ tasks, setTasks }) {
    const [task, setTask] = useState("");

    const handleAddTaskSubmit = (e) => {
        e.preventDefault();
        var taskValue = new FormData(e.target).get("task");

        if (!taskValue || !taskValue.trim()) {
            alert("Please enter a task");
            return;
        }

        setTasks([...tasks, { text: taskValue, completed: false }]); // Update the tasks state with the new task
        setTask(""); // Clear the input field after adding the task
    }

    return (
        <div className="add-task-container">
            <form className="add-task-form" onSubmit={handleAddTaskSubmit}>
                <input type="text" name="task" onChange={(e) => setTask(e.target.value)} value={task} placeholder="Enter a task..." aria-label="Task name" />
                <button type="submit" className="add-task-button">+ Add Task</button>
            </form>
        </div>
    )
}

export default AddTask;