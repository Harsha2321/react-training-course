import { useState } from 'react';
import './toDoList.css';

// TASK-2 Adding Interactivity using useState() [TODO List]

function ToDoList() {
    var [task, setTask] = useState('');
    var [taskList, setTaskList] = useState([]);
    var [filteredTaskList, setFilteredTaskList] = useState([]);
    var [taskLabel, setTaskLabel] = useState('');

    const pendingTasks = taskList.filter((task) => task.isPending);
    const completedTasks = taskList.filter((task) => task.isCompleted);

    var addTaskToList = (task) => {
        if (task !== '') {
            var taskData = {
                taskDescription: task,
                isCompleted: false,
                isPending: true,
            }
            const newTaskList = [...taskList, taskData];
            setTaskList(newTaskList);
            setTask('');
        }
    }

    function setTaskStatus(isChecked, tindex) {
        const updatedTaskList = taskList.map((task, index) => {
            if (index === tindex) {
                return {
                    ...task,
                    isCompleted: isChecked,
                    isPending: !isChecked
                };
            }
            return task;

        });
        setTaskList(updatedTaskList);
    }

    function removeTask(tindex) {
        const updatedTaskList = taskList.filter((task, index) => index !== tindex);
        setTaskList(updatedTaskList);
    }

    function filterTaskByStatus(status) {
        const filteredTasks = taskList.filter((task) => {
            return status === 'pending' ? task.isPending : task.isCompleted;
        });

        setFilteredTaskList(filteredTasks);
        setTaskLabel(`List of ${status === 'pending' ? 'Pending' : 'Completed'} Tasks`);
    }

    return (
        <div>
            <div class="todolist-header">
                <h2>To Do List</h2>
                <div class="todolist-input">
                    <input type="text" value={task} onChange={(e) => setTask(e.target.value)} />
                    <button onClick={() => { addTaskToList(task) }}>Add Task</button>
                </div>
            </div>
            <div class="todolist-body">
                <div class="todo-list">
                    <p className={taskList.length > 0 ? 'showList' : 'hideList'}>List Of Tasks</p>
                    {taskList.map((item, index) => (
                        <div class={`todolist-item ${item.isCompleted ? 'taskcompleted' : ''}`}>
                            <p class="task-list">
                                <input type="checkbox" checked={item.isCompleted} onChange={(e) => setTaskStatus(e.target.checked, index)} />
                                {item.taskDescription}
                            </p>
                            <button onClick={() => removeTask(index)}>Remove Task</button>
                        </div>
                    ))}
                </div>
                <div class={`${pendingTasks.length || completedTasks.length > 0 ? 'showList' : 'hideList'} pending-list`}>
                    <button onClick={() => filterTaskByStatus('pending')}>Show Pending Tasks</button>
                    <button onClick={() => filterTaskByStatus('completed')}>Show Completed Tasks</button>
                    <div className={filteredTaskList.length ? 'showList' : 'hideList'}>
                        <p>{taskLabel}</p>
                        {filteredTaskList.map((item, index) => (
                            <div class="todolist-item">
                                <p class="task-list">{index + 1}. {item.taskDescription}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div class="todolist-footer">
                <p>Total Number of Tasks: {taskList.length}</p>
                <p>Total Number of Pending Tasks: {pendingTasks.length}</p>
                <p>Total Number of Completed Tasks: {completedTasks.length}</p>
            </div>
        </div>
    )
};

export default ToDoList;