import "./todoList.css"

import { useState } from "react";

import AddTask from "./AddTask";
import Stats from "./Stats";
import { PendingTasks, CompletedTasks } from "./TaskList";

import checkIcon from "../../assets/check.png";

function TodoList() {
    const [tasks, setTasks] = useState([]); // State to hold the list of tasks

    return (
        <div className="todo-list-container">
            <div className="todo-list-header">
                <img src={checkIcon} alt="Check" className="check-icon" />
                <h2>Todo List</h2>
            </div>
            <AddTask tasks={tasks} setTasks={setTasks} />
            <Stats tasks={tasks} />
            <PendingTasks tasks={tasks} setTasks={setTasks} />
            <CompletedTasks tasks={tasks} setTasks={setTasks} />
        </div>
    )
}

export default TodoList;