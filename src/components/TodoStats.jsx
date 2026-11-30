
import React from 'react';

function TodoStats({ totalTasks, completedTasks, pendingTasks }) {

    return (
        <div className="statistics">

            <h2>Todo Statistics</h2>

            <p>Total Tasks: {totalTasks}</p>

            <p>Completed Tasks: {completedTasks}</p>

            <p>Pending Tasks: {pendingTasks}</p>

        </div>
    );
}

export default TodoStats;
