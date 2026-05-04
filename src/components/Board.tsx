import React, { useState } from 'react';
import type { Board as BoardType, ColumnId, Task as TaskType } from '../types';
import Column from './Column';
import '../styles/Board.css';

interface BoardProps {
  board: BoardType;
  onUpdateBoard: (board: BoardType) => void;
}

const Board: React.FC<BoardProps> = ({ board, onUpdateBoard }) => {
  const [draggingTask, setDraggingTask] = useState<{
    taskId: string;
    fromColumnId: ColumnId;
    task: TaskType;
  } | null>(null);

  const columnOrder: ColumnId[] = ['todo', 'inProgress', 'done'];

  const handleTaskDragStart = (task: TaskType, columnId: ColumnId) => {
    setDraggingTask({ taskId: task.id, fromColumnId: columnId, task });
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, toColumnId: ColumnId) => {
    e.preventDefault();

    if (!draggingTask) return;

    const { taskId, fromColumnId, task } = draggingTask;

    const newBoard = { ...board };

    // Remove task from source column
    newBoard[fromColumnId].tasks = newBoard[fromColumnId].tasks.filter(
      (t) => t.id !== taskId
    );

    // Add task to destination column
    newBoard[toColumnId].tasks.push(task);

    onUpdateBoard(newBoard);
    setDraggingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    const newBoard = { ...board };
    for (const columnId of columnOrder) {
      newBoard[columnId].tasks = newBoard[columnId].tasks.filter(
        (t) => t.id !== taskId
      );
    }
    onUpdateBoard(newBoard);
  };

  return (
    <div className="board">
      <div className="columns-container">
        {columnOrder.map((columnId) => (
          <Column
            key={columnId}
            column={board[columnId]}
            onDeleteTask={handleDeleteTask}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onTaskDragStart={handleTaskDragStart}
            draggingTaskId={draggingTask?.taskId}
          />
        ))}
      </div>
    </div>
  );
};

export default Board;
