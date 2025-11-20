type FilterType = "all" | "active" | "completed";

interface EmptyStateProps {
  filter: FilterType;
}

export default function EmptyState({ filter }: EmptyStateProps) {
  const messages = {
    all: {
      title: "No todos yet!",
      description: "Create your first todo to get started.",
    },
    active: {
      title: "No active todos",
      description: "All tasks are completed! 🎉",
    },
    completed: {
      title: "No completed todos",
      description: "Complete some tasks to see them here.",
    },
  };

  const message = messages[filter];

  return (
    <div className="p-12 sm:p-16 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mb-4">
        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <p className="text-xl text-gray-600 font-semibold mb-2">{message.title}</p>
      <p className="text-sm text-gray-500">{message.description}</p>
    </div>
  );
}
