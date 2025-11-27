import { useState, useEffect } from 'react';
import { Task, ColumnId, TaskState } from '../types';
import { nanoid } from 'nanoid';

const STORAGE_KEY = 'taskBoardData';

const useTaskStore = () => {
  const [tasks, setTasks] = useState<TaskState>({
    todo: [],
    inProgress: [],
    done: [],
  });

  // 从 localStorage 加载数据
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setTasks(parsedData);
      } catch (error) {
        console.error('Failed to parse saved tasks:', error);
      }
    }
  }, []);

  // 保存数据到 localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // 添加任务
  const addTask = (columnId: ColumnId, taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: nanoid(),
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => ({
      ...prev,
      [columnId]: [...prev[columnId], newTask],
    }));
  };

  // 删除任务
  const deleteTask = (columnId: ColumnId, taskId: string) => {
    setTasks((prev) => ({
      ...prev,
      [columnId]: prev[columnId].filter((task) => task.id !== taskId),
    }));
  };

  // 移动任务
  const moveTask = (fromColumn: ColumnId, toColumn: ColumnId, taskId: string) => {
    setTasks((prev) => {
      // 找到要移动的任务
      const taskToMove = prev[fromColumn].find((task: Task) => task.id === taskId);
      if (!taskToMove) return prev;

      // 从原列删除
      const newFromColumn = prev[fromColumn].filter((task: Task) => task.id !== taskId);
      // 添加到目标列
      const newToColumn = [...prev[toColumn], taskToMove];

      return {
        ...prev,
        [fromColumn]: newFromColumn,
        [toColumn]: newToColumn,
      };
    });
  };

  // 重新排序任务
  const reorderTasks = (columnId: ColumnId, newTasks: Task[]) => {
    setTasks((prev) => ({
      ...prev,
      [columnId]: newTasks,
    }));
  };

  return {
    tasks,
    addTask,
    deleteTask,
    moveTask,
    reorderTasks,
  };
};

export default useTaskStore;
