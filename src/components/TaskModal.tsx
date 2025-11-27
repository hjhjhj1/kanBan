import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Priority, ColumnId } from '../types';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (columnId: ColumnId, taskData: { title: string; description?: string; priority: Priority }) => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onAddTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [columnId, setColumnId] = useState<ColumnId>('todo');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask(columnId, { title: title.trim(), description: description.trim() || undefined, priority });
    
    // 重置表单
    setTitle('');
    setDescription('');
    setPriority('medium');
    setColumnId('todo');
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6">
        {/* 模态框头部 */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">添加新任务</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="关闭"
          >
            <X size={24} />
          </button>
        </div>

        {/* 表单 */}
        <form onSubmit={handleSubmit}>
          {/* 任务标题 */}
          <div className="mb-4">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              任务标题 *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="请输入任务标题"
              required
            />
          </div>

          {/* 任务描述 */}
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              任务描述
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="请输入任务描述（可选）"
            ></textarea>
          </div>

          {/* 优先级 */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">优先级 *</label>
            <div className="flex gap-2">
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="priority"
                  value="high"
                  checked={priority === 'high'}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="text-priority-high"
                />
                <span className="text-sm">高</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="priority"
                  value="medium"
                  checked={priority === 'medium'}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="text-priority-medium"
                />
                <span className="text-sm">中</span>
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="priority"
                  value="low"
                  checked={priority === 'low'}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="text-priority-low"
                />
                <span className="text-sm">低</span>
              </label>
            </div>
          </div>

          {/* 目标列 */}
          <div className="mb-6">
            <label htmlFor="column" className="block text-sm font-medium text-gray-700 mb-1">
              目标列 *
            </label>
            <select
              id="column"
              value={columnId}
              onChange={(e) => setColumnId(e.target.value as ColumnId)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todo">待办</option>
              <option value="inProgress">进行中</option>
              <option value="done">已完成</option>
            </select>
          </div>

          {/* 按钮 */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              确认添加
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
