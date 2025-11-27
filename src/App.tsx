import React, { useState } from 'react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import Header from './components/Header';
import Column from './components/Column';
import TaskModal from './components/TaskModal';
import useTaskStore from './hooks/useTaskStore';
import { Column as ColumnType, ColumnId, Task } from './types';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { tasks, addTask, deleteTask, moveTask, reorderTasks } = useTaskStore();

  // 定义列
  const columns: ColumnType[] = [
    { id: 'todo', title: '待办' },
    { id: 'inProgress', title: '进行中' },
    { id: 'done', title: '已完成' },
  ];

  // 传感器配置
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // 处理拖拽结束
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // 如果拖拽到同一个位置，不处理
    if (activeId === overId) return;

    // 检查是否是任务拖拽到列中
    const isActiveATask = typeof activeId === 'string';
    const isOverAColumn = columns.some((column) => column.id === overId);

    if (isActiveATask && isOverAColumn) {
      // 从原列中找到任务
      let fromColumnId: ColumnId | null = null;
      let taskToMove = null;

      for (const columnId in tasks) {
        const columnTasks = tasks[columnId as ColumnId];
        const task = columnTasks.find((t: Task) => t.id === activeId);
        if (task) {
          fromColumnId = columnId as ColumnId;
          taskToMove = task;
          break;
        }
      }

      if (fromColumnId && taskToMove) {
        // 移动任务到目标列
        moveTask(fromColumnId, overId as ColumnId, activeId);
      }
      return;
    }

    // 检查是否是任务在同一列中拖拽
    const isOverATask = typeof overId === 'string';
    if (isActiveATask && isOverATask) {
      // 找到任务所在的列
      let columnId: ColumnId | null = null;
      let columnTasks: Task[] = [];

      for (const cid in tasks) {
        const tasksInColumn = tasks[cid as ColumnId];
        if (tasksInColumn.some((t: Task) => t.id === activeId)) {
          columnId = cid as ColumnId;
          columnTasks = [...tasksInColumn];
          break;
        }
      }

      if (columnId) {
        // 重新排序任务
        const oldIndex = columnTasks.findIndex((t: Task) => t.id === activeId);
        const newIndex = columnTasks.findIndex((t: Task) => t.id === overId);

        if (oldIndex !== -1 && newIndex !== -1) {
          const newTasks = arrayMove(columnTasks, oldIndex, newIndex);
          reorderTasks(columnId, newTasks);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={columns.map((column) => column.id)} strategy={verticalListSortingStrategy}>
            <div className="flex gap-6 flex-wrap justify-center">
              {columns.map((column) => (
                <Column
                  key={column.id}
                  column={column}
                  tasks={tasks[column.id]}
                  onAddTask={() => setIsModalOpen(true)}
                  onDeleteTask={deleteTask}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </main>

      {/* 任务模态框 */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddTask={addTask}
      />
    </div>
  );
};

export default App;
