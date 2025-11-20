type FilterType = "all" | "active" | "completed";

interface FilterTabsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  totalCount: number;
  activeCount: number;
  completedCount: number;
}

export default function FilterTabs({ 
  currentFilter, 
  onFilterChange, 
  totalCount, 
  activeCount, 
  completedCount 
}: FilterTabsProps) {
  const filterButtons = [
    { value: "all" as FilterType, label: `All (${totalCount})` },
    { value: "active" as FilterType, label: `Active (${activeCount})` },
    { value: "completed" as FilterType, label: `Completed (${completedCount})` },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-4 mb-6 border border-gray-100 animate-fadeIn">
      <div className="flex flex-wrap gap-2">
        {filterButtons.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
              currentFilter === value
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
