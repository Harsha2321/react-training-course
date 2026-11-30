import clockIcon from "../../assets/clock.jpg";
import correctIcon from "../../assets/correct.png";

export function PendingTasks({ tasks, setTasks }) {
    const handlePendingDelete = (index) => {
        const updatedTasks = [...tasks];
        updatedTasks.splice(index, 1); // Remove the task at the specified index

        setTasks(updatedTasks);
    }

    const handlePendingToggle = (index) => {
        const updatedTasks = [...tasks];
        updatedTasks[index].completed = !updatedTasks[index].completed; // Toggle the completed status of the task at the specified index
        setTasks(updatedTasks);
    }

    return (
        <section className="task-section pending-section">
            <div className="task-section-header">
                <img src={clockIcon} alt="" className="section-icon" />
                <h2>Pending Tasks</h2>
                <span className="task-count">{tasks.filter(t => !t.completed).length}</span>
            </div>
            <div className="task-items">
                {tasks.map((task, index) => {
                    return (task.completed === false && (<div className="task-row" key={index}>
                        <input type="checkbox" onChange={() => handlePendingToggle(index)} aria-label={`Mark ${task.text} as completed`} />
                        <span className="task-text">{task.text}</span>
                        <button className="delete-task-button" onClick={() => handlePendingDelete(index)}>Delete</button>
                    </div>));
                })}
            </div>
        </section>
    )
}

export function CompletedTasks({ tasks, setTasks }) {
    const handleCompletedDelete = (index) => {
        const updatedTasks = [...tasks];
        updatedTasks.splice(index, 1); // Remove the task at the specified index

        setTasks(updatedTasks);
    }

    const handleCompletedToggle = (index) => {
        const updatedTasks = [...tasks];
        updatedTasks[index].completed = !updatedTasks[index].completed; // Toggle the completed status of the task at the specified index
        setTasks(updatedTasks);
    }

    return (
        <section className="task-section completed-section">
            <div className="task-section-header">
                <img src={correctIcon} alt="" className="section-icon" />
                <h2>Completed Tasks</h2>
                <span className="task-count">{tasks.filter(t => t.completed).length}</span>
            </div>
            <div className="task-items">
                {tasks.map((task, index) => {
                    return (task.completed === true && (<div className="task-row" key={index}>
                        <input type="checkbox" checked onChange={() => handleCompletedToggle(index)} aria-label={`Mark ${task.text} as pending`} />
                        <span className="task-text completed">{task.text}</span>
                        <button className="delete-task-button" onClick={() => handleCompletedDelete(index)}>Delete</button>
                    </div>));
                })}
            </div>
        </section>
    )
}