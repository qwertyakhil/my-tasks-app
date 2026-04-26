export default function Dashboard({ tasks }) {
  const total = tasks.length;
  // Fallback to catching all dates by verifying valid date fields
  const completedToday = tasks.filter(t => t.completed && new Date(t.updatedAt).toDateString() === new Date().toDateString()).length;
  
  const overdueCount = tasks.filter(t => !t.completed && new Date(t.dueDate) < new Date(new Date().setHours(0,0,0,0))).length;
  const highPriorityCount = tasks.filter(t => !t.completed && t.priority === "High").length;

  const stats = [
    { label: "Total Tasks", value: total, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Done Today", value: completedToday, color: "text-green-600", bg: "bg-green-50" },
    { label: "Overdue", value: overdueCount, color: "text-red-600", bg: "bg-red-50" },
    { label: "High Priority", value: highPriorityCount, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, i) => (
        <div key={i} className={`${stat.bg} p-6 rounded-2xl border border-gray-100/50 shadow-sm flex flex-col items-center justify-center text-center transition-transform hover:-translate-y-1`}>
          <div className={`text-4xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
          <div className="text-sm font-medium text-gray-600 uppercase tracking-wide">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
