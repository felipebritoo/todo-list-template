import React, { useState } from 'react';
import Form from './components/Form';
import Todo from './components/Todo';
import './index.css';

function App() {
  const [tasks, setTasks] = useState([]);
  
  // Adicionar nova tarefa
  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
  };

  // Remover tarefa
  const removeTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Marcar tarefa como concluída
  const toggleTaskCompletion = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Limpar tarefas concluídas
  const clearCompletedTasks = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  // Contadores de tarefas
  const pendingTasks = tasks.filter((task) => !task.completed).length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <div className="app">
      <h1>Lista de Tarefas</h1>
      <Form addTask={addTask} />
      <div className="task-stats">
        <p>Tarefas pendentes: {pendingTasks}</p>
        <p>Tarefas concluídas: {completedTasks}</p>
      </div>
      <ul className="task-list">
        {tasks.map((task) => (
          <Todo
            key={task.id}
            task={task}
            removeTask={removeTask}
            toggleTaskCompletion={toggleTaskCompletion}
          />
        ))}
      </ul>
      {completedTasks > 0 && (
        <button className="clear-button" onClick={clearCompletedTasks}>
          Limpar Concluídas
        </button>
      )}
    </div>
  );
}

export default App;