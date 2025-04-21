import React from 'react';

function Todo({ task, removeTask, toggleTaskCompletion }) {
  return (
    <li className={task.completed ? 'completed' : ''}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTaskCompletion(task.id)}
      />
      <span>{task.text}</span>
      <button onClick={() => removeTask(task.id)}>X</button>
    </li>
  );
}

export default Todo;