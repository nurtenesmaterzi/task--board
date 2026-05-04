import React, { useState, useEffect } from 'react';
import type { Board as BoardType } from './types';
import Board from './components/Board';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

const DEFAULT_BOARD: BoardType = {
  todo: {
    id: 'todo',
    title: 'To Do',
    tasks: [],
  },
  inProgress: {
    id: 'inProgress',
    title: 'In Progress',
    tasks: [],
  },
  done: {
    id: 'done',
    title: 'Done',
    tasks: [],
  },
};

function App() {
  const [board, setBoard] = useLocalStorage('kanban-board', DEFAULT_BOARD);
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedColumn, setSelectedColumn] = useState<'todo' | 'inProgress' | 'done'>('todo');

  // Keyboard shortcut for 'n' to create a new task
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (e.key.toLowerCase() === 'n' && !isAddingTask) {
        setIsAddingTask(true);
        setSelectedColumn('todo');
      }
      if (e.key === 'Escape' && isAddingTask) {
        setIsAddingTask(false);
        setNewTaskTitle('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAddingTask]);

  const handleAddTask = () => {
    if (newTaskTitle.trim() === '') return;

    const newTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle,
      createdAt: Date.now(),
    };

    const newBoard = { ...board };
    newBoard[selectedColumn].tasks.push(newTask);
    setBoard(newBoard);

    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTask();
    } else if (e.key === 'Escape') {
      setIsAddingTask(false);
      setNewTaskTitle('');
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Kanban Task Board</h1>
        <div className="header-actions">
          <button
            className="btn btn-primary"
            onClick={() => {
              setIsAddingTask(true);
              setSelectedColumn('todo');
            }}
          >
            + New Task (N)
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              if (confirm('Are you sure you want to clear all tasks?')) {
                setBoard(DEFAULT_BOARD);
              }
            }}
          >
            Clear All
          </button>
        </div>
      </header>

      {isAddingTask && (
        <div className="new-task-modal">
          <div className="modal-content">
            <h2>Create New Task</h2>
            <div className="form-group">
              <label htmlFor="task-input">Task Title</label>
              <input
                id="task-input"
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter task title..."
                autoFocus
              />
            </div>
            <div className="form-group">
              <label htmlFor="column-select">Column</label>
              <select
                id="column-select"
                value={selectedColumn}
                onChange={(e) => setSelectedColumn(e.target.value as 'todo' | 'inProgress' | 'done')}
              >
                <option value="todo">To Do</option>
                <option value="inProgress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleAddTask}>
                Add Task
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setIsAddingTask(false);
                  setNewTaskTitle('');
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="app-main">
        <Board board={board} onUpdateBoard={setBoard} />
      </main>

      <footer className="app-footer">
        <p>💡 Tip: Press <strong>N</strong> to create a new task, drag tasks between columns</p>
      </footer>
    </div>
  );
}

export default App;
