import { useState, useReducer } from "react";

const InitialTasks = [
  { id: 1, title: "Learn React", completed: false },
  { id: 2, title: "Learn useReducer", completed: false },
  { id: 3, title: "Practice JavaScript", completed: true },
];

function TaskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, action.payload];
    case "DELETE_TASK":
      return state.filter((task) => task.id != action.payload);
    case "CLEAR_COMPLETED":
      return state.filter((task) => task.completed === false);
    case "TOGGLE_TASK":
      return state.map((t) =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t,
      );
    case "RESET":
      return InitialTasks;
    default:
      return state;
  }
}

export default function TaskManager() {
  const [tasks, dispatchTask] = useReducer(TaskReducer, InitialTasks);
  const [task, setTask] = useState(InitialTasks[0]);

  return (
    <>
      {tasks.length === 0 && <p>No tasks</p>}
      {tasks.map((task) => (
        <ul key={task.id}>
          <li>{task.id}</li>
          <li>{task.title}</li>
          <li>{task.completed ? "completed" : "not completed"}</li>
          <button
            onClick={() =>
              dispatchTask({ type: "DELETE_TASK", payload: task.id })
            }
          >
            remove
          </button>
          <button
            onClick={() =>
              dispatchTask({ type: "TOGGLE_TASK", payload: task.id })
            }
          >
            toggle
          </button>
        </ul>
      ))}
      <input
        type="text"
        value={task?.title}
        onChange={(e) =>
          setTask({
            id: tasks[tasks.length - 1].id + 1,
            title: e.target.value,
            completed: false,
          })
        }
      />
      <button onClick={() => dispatchTask({ type: "ADD_TASK", payload: task })}>
        add task
      </button>
      <br />
      <button onClick={() => dispatchTask({ type: "CLEAR_COMPLETED" })}>
        clear completed
      </button>
      <br />
      <button onClick={() => dispatchTask({ type: "RESET" })}>reset</button>
    </>
  );
}
