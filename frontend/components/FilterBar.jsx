export default function FilterBar({ statusFilter, setStatusFilter, priorityFilter, setPriorityFilter, sortOption, setSortOption }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-hide">
        {["All", "Active", "Completed"].map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${statusFilter === status ? "bg-black text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          >
            {status}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <select 
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="text-sm border border-gray-200 bg-gray-50 rounded-lg px-3 py-1.5 font-medium text-gray-700 outline-none focus:ring-2 focus:ring-black"
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        
        <select 
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="text-sm border border-gray-200 bg-gray-50 rounded-lg px-3 py-1.5 font-medium text-gray-700 outline-none focus:ring-2 focus:ring-black"
        >
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
          <option value="createdAt">Created Date</option>
        </select>
      </div>
    </div>
  );
}
