"use client";
import { useState } from "react";
import { format, isToday, isBefore, parseISO, startOfDay } from "date-fns";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const handleUpdate = () => {
    if (title.trim() && title !== task.title) {
      onUpdate(task.id, { title: title.trim() });
    }
    setIsEditing(false);
  };

  const isOverdue = !task.completed && isBefore(startOfDay(parseISO(task.dueDate)), startOfDay(new Date()));
  const dueToday = !task.completed && isToday(parseISO(task.dueDate));

  let priorityColor = "bg-green-100 text-green-800";
  if (task.priority === "High") priorityColor = "bg-red-100 text-red-800";
  if (task.priority === "Medium") priorityColor = "bg-amber-100 text-amber-800";

  let bgClass = "bg-white";
  if (isOverdue) bgClass = "bg-red-50";
  else if (dueToday) bgClass = "bg-amber-50";

  return (
    <div className={`p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between gap-4 transition-all hover:shadow-md ${bgClass}`}>
      <div className="flex items-center gap-4 flex-1">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={(e) => onUpdate(task.id, { completed: e.target.checked })}
          className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
        />
        <div className="flex-1">
          {isEditing ? (
            <input 
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleUpdate}
              onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
              className="w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-black text-gray-900 font-medium"
            />
          ) : (
            <div 
              onClick={() => !task.completed && setIsEditing(true)}
              className={`font-medium text-gray-900 cursor-text ${task.completed ? "line-through text-gray-400" : ""}`}
            >
              {task.title}
            </div>
          )}
          <div className="text-xs text-gray-500 mt-1 flex items-center gap-2">
            <span className={isOverdue ? "text-red-600 font-medium" : dueToday ? "text-amber-600 font-medium" : ""}>
              Due {format(parseISO(task.dueDate), "MMM d, yyyy")}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColor}`}>
          {task.priority}
        </span>
        <button 
          onClick={() => {
            if (confirm("Are you sure you want to delete this task?")) {
              onDelete(task.id);
            }
          }}
          className="text-gray-400 hover:text-red-500 transition-colors p-1"
          aria-label="Delete task"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
