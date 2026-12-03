
import { useReducer } from "react";

const initialTasks = [
  { id: 1, name: "Learn React", completed: false },
  { id: 2, name: "Practice JavaScript", completed: false }
];

function taskReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now(),
          name: action.payload,
          completed: false
        }
      ];

    case "DELETE":
      return state.filter(
        task => task.id !== action.payload
      );

    case "TOGGLE":
      return state.map(task =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    default:
      return state;
  }
}

function TaskApp() {
  const [tasks, dispatch] = useReducer(
    taskReducer,
    initialTasks
  );

  return (
    <div>
      <h2>Task Management</h2>

      <button
        onClick={() =>
          dispatch({
            type: "ADD",
            payload: "New Task"
          })
        }
      >
        Add Task
      </button>

      {tasks.map(task => (
        <div key={task.id}>
          <span
            onClick={() =>
              dispatch({
                type: "TOGGLE",
                payload: task.id
              })
            }
            style={{
              textDecoration: task.completed
                ? "line-through"
                : "none",
              cursor: "pointer"
            }}
          >
            {task.name}
          </span>

          <button
            onClick={() =>
              dispatch({
                type: "DELETE",
                payload: task.id
              })
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskApp;
