import React from 'react';
import { Plus } from 'lucide-react';
import { Column as ColumnType, Task, ColumnId } from '../types';
import TaskCard from './TaskCard';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onAddTask: () => void;
  onDeleteTask: (columnId: ColumnId, taskId: string) => void;
}

const Column: React.FC<ColumnProps> = ({ column, tasks, onAddTask, onDeleteTask }) => {
  const { attributes, setNodeRef, transform, transition, isDragging } = useSortable({ id: column.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="bg-gray-100 rounded-lg shadow-md p-4 min-w-[350px] max-w-[350px]"
    >
      {/* 列头部 */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">{column.title}</h2>
        <button
          onClick={onAddTask}
          className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
          aria-label="添加任务"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* 任务列表 */}
      <div className="min-h-[400px] space-y-2">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={() => onDeleteTask(column.id, task.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Column;
