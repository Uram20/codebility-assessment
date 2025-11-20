import TodoItem from "./TodoItem";
import EmptyState from "./EmptyState";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

type FilterType = "all" | "active" | "completed";

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  onToggle: (id: string, completed: boolean) => void;
  onUpdate: (id: string, newTitle: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ todos, filter, onToggle, onUpdate, onDelete }: TodoListProps) {
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-gray-100 animate-fadeIn">
      {filteredTodos.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <div className="divide-y divide-gray-100">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
