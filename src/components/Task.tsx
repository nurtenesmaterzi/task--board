import React from 'react';
import type { Task as TaskType } from '../types';
import '../styles/Task.css';

interface TaskProps {
  task: TaskType;
  onDelete: (taskId: string) => void;
  onDragStart: () => void;
  isDragging?: boolean;
}

const Task: React.FC<TaskProps> = ({ task, onDelete, onDragStart, isDragging }) => {
  return (
    <div
      className={`task ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={onDragStart}
    >
      <div className="task-content">
        <p className="task-title">{task.title}</p>
      </div>
      <button
        className="task-delete-btn"
        onClick={() => onDelete(task.id)}
        title="Delete task"
      >
        ×
      </button>
    </div>
  );
};

export default Task;
