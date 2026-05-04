import React from 'react';
import type { Column as ColumnType, ColumnId, Task as TaskType } from '../types';
import Task from './Task';
import '../styles/Column.css';

interface ColumnProps {
  column: ColumnType;
  onDeleteTask: (taskId: string) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, columnId: ColumnId) => void;
  onTaskDragStart: (task: TaskType, columnId: ColumnId) => void;
  draggingTaskId?: string;
}

const Column: React.FC<ColumnProps> = ({
  column,
  onDeleteTask,
  onDragOver,
  onDrop,
  onTaskDragStart,
  draggingTaskId,
}) => {
  return (
    <div
      className="column"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id as ColumnId)}
    >
      <div className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span className="task-count">{column.tasks.length}</span>
      </div>
      <div className="tasks-container">
        {column.tasks.length === 0 ? (
          <div className="empty-state">No tasks yet</div>
        ) : (
          column.tasks.map((task) => (
            <Task
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onDragStart={() => onTaskDragStart(task, column.id as ColumnId)}
              isDragging={draggingTaskId === task.id}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Column;
