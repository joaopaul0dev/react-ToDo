import { useEffect, useRef, useState } from "react";
import {
  FaCheck,
  FaEdit,
  FaPlus,
  FaTrash,
  FaTimes,
} from "react-icons/fa";

import "./App.css";

const STORAGE_KEY = "taskList";

function readTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(savedTasks)) return [];

    return savedTasks.map((task, index) => {
      if (typeof task === "string") {
        return { id: `legacy-${index}`, text: task, completed: false };
      }
      return {
        id: task.id || `task-${index}-${Date.now()}`,
        text: task.text,
        completed: Boolean(task.completed),
      };
    });
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const activeCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.length - activeCount;
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = newTask.trim();
    if (!text) return;

    const isDuplicate = tasks.some(
      (task) =>
        task.id !== editingId &&
        task.text.toLocaleLowerCase() === text.toLocaleLowerCase(),
    );
    if (isDuplicate) return;

    if (editingId) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingId ? { ...task, text } : task,
        ),
      );
      setEditingId(null);
    } else {
      setTasks((currentTasks) => [
        ...currentTasks,
        {
          id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${currentTasks.length}`,
          text,
          completed: false,
        },
      ]);
    }

    setNewTask("");
    inputRef.current?.focus();
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setNewTask(task.text);
    inputRef.current?.focus();
  };

  const cancelEdit = () => {
    setEditingId(null);
    setNewTask("");
  };

  const handleToggle = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const handleDelete = (id) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id),
    );
    if (editingId === id) cancelEdit();
  };

  const clearCompleted = () => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => !task.completed),
    );
  };

  return (
    <main className="app-shell">
      <section className="todo-card" aria-labelledby="todo-title">
        <header className="todo-header">
          <div>
            
            <h1 id="todo-title">Minhas tarefas</h1>
          </div>
          <span className="progress-badge" aria-label={`${activeCount} tarefas pendentes`}>
            {activeCount}
          </span>
        </header>

        <form onSubmit={handleSubmit} className="task-form">
          <label className="sr-only" htmlFor="task-input">
            Nova tarefa
          </label>
          <input
            ref={inputRef}
            id="task-input"
            type="text"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder={editingId ? "Editar tarefa..." : "O que você precisa fazer?"}
            maxLength={120}
            autoComplete="off"
          />
          {editingId ? (
            <button className="cancel-button" type="button" onClick={cancelEdit} aria-label="Cancelar edição">
              <FaTimes />
            </button>
          ) : null}
          <button className="add-button" type="submit" aria-label={editingId ? "Salvar tarefa" : "Adicionar tarefa"}>
            {editingId ? <FaCheck /> : <FaPlus />}
          </button>
        </form>

        {tasks.length > 0 ? (
          <div className="filters" aria-label="Filtrar tarefas">
            {[
              ["all", "Todas"],
              ["active", "Pendentes"],
              ["completed", "Concluídas"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={filter === value ? "active" : ""}
                onClick={() => setFilter(value)}
                aria-pressed={filter === value}
              >
                {label}
              </button>
            ))}
          </div>
        ) : null}

        <ul className="task-list" aria-live="polite">
          {filteredTasks.map((task) => (
            <li key={task.id} className={task.completed ? "completed" : ""}>
              <button
                type="button"
                className="check-button"
                onClick={() => handleToggle(task.id)}
                aria-label={task.completed ? `Marcar "${task.text}" como pendente` : `Concluir "${task.text}"`}
                aria-pressed={task.completed}
              >
                {task.completed ? <FaCheck /> : null}
              </button>
              <span className="task-text">{task.text}</span>
              <div className="task-actions">
                <button type="button" onClick={() => handleEdit(task)} aria-label={`Editar "${task.text}"`}>
                  <FaEdit />
                </button>
                <button type="button" onClick={() => handleDelete(task.id)} aria-label={`Excluir "${task.text}"`}>
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {tasks.length === 0 ? (
          <div className="empty-state">
            <span>✓</span>
            <p>Nenhuma tarefa por aqui</p>
            <small>Adicione a primeira tarefa para começar.</small>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma tarefa nesta categoria.</p>
          </div>
        ) : null}

        {tasks.length > 0 ? (
          <footer className="todo-footer">
            <span>{activeCount} pendente{activeCount === 1 ? "" : "s"}</span>
            {completedCount > 0 ? (
              <button type="button" onClick={clearCompleted}>Limpar concluídas</button>
            ) : null}
          </footer>
        ) : null}
      </section>
    </main>
  );
}
