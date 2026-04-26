"use client";
import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/components/AuthProvider";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import Dashboard from "@/components/Dashboard";
import TaskList from "@/components/TaskList";
import FilterBar from "@/components/FilterBar";
import AddTaskForm from "@/components/AddTaskForm";
import AuthButton from "@/components/AuthButton";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [tasks, setTasks] = useState([]);
  const [isFetching, setIsFetching] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortOption, setSortOption] = useState("dueDate");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      loadTasks();
    }
  }, [user]);

  const loadTasks = async () => {
    try {
      setIsFetching(true);
      const data = await api.getTasks();
      setTasks(data);
    } catch (error) {
      console.error("Failed to load tasks", error);
    } finally {
      setIsFetching(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await api.createTask(taskData);
      setTasks([newTask, ...tasks]);
    } catch (error) {
      console.error("Failed to create task", error);
    }
  };

  const handleUpdateTask = async (id, updateData) => {
    try {
      // Optimistic upate
      setTasks(tasks.map(t => t.id === id ? { ...t, ...updateData } : t));
      const updatedTask = await api.updateTask(id, updateData);
      setTasks(prev => prev.map(t => t.id === id ? updatedTask : t));
    } catch (error) {
      console.error("Failed to update task", error);
      loadTasks(); // rollback on error
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setTasks(tasks.filter(t => t.id !== id));
      await api.deleteTask(id);
    } catch (error) {
      console.error("Failed to delete task", error);
      loadTasks();
    }
  };

  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Filters
    if (statusFilter === "Active") result = result.filter(t => !t.completed);
    if (statusFilter === "Completed") result = result.filter(t => t.completed);
    if (priorityFilter !== "All") result = result.filter(t => t.priority === priorityFilter);

    // Sorting
    result.sort((a, b) => {
      if (sortOption === "dueDate") {
        return new Date(a.dueDate) - new Date(b.dueDate);
      } else if (sortOption === "priority") {
        const pMap = { High: 3, Medium: 2, Low: 1 };
        return pMap[b.priority] - pMap[a.priority];
      } else if (sortOption === "createdAt") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });

    return result;
  }, [tasks, statusFilter, priorityFilter, sortOption]);

  const overdueCount = tasks.filter(t => !t.completed && new Date(t.dueDate) < new Date(new Date().setHours(0,0,0,0))).length;
  
  useEffect(() => {
    document.title = overdueCount > 0 ? `(${overdueCount}) My Tasks` : "My Tasks";
  }, [overdueCount]);

  if (loading || (!user && !loading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight">My Tasks</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-sm font-medium text-gray-600">{user.email}</div>
            <AuthButton />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-8">
        <Dashboard tasks={tasks} />
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <h2 className="text-lg font-bold mb-4">Add Task</h2>
            <AddTaskForm onAdd={handleAddTask} />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Your Tasks</h2>
          </div>
          
          <FilterBar 
            statusFilter={statusFilter} setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter}
            sortOption={sortOption} setSortOption={setSortOption}
          />

          {isFetching ? (
            <div className="flex justify-center py-12">
               <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <TaskList 
              tasks={filteredAndSortedTasks} 
              onUpdateTask={handleUpdateTask} 
              onDeleteTask={handleDeleteTask} 
            />
          )}
        </div>
      </main>
    </div>
  );
}
