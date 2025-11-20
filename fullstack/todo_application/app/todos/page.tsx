"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import PageHeader from "@/components/todos/PageHeader";
import TodoForm from "@/components/todos/TodoForm";
import FilterTabs from "@/components/todos/FilterTabs";
import TodoStats from "@/components/todos/TodoStats";
import TodoList from "@/components/todos/TodoList";
import LoadingSpinner from "@/components/todos/LoadingSpinner";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { useTodos } from "@/hooks/useTodos";

type FilterType = "all" | "active" | "completed";

export default function TodosPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");

  const { todos, isLoading, error, setError, createTodo, toggleTodo, updateTodo, deleteTodo } = 
    useTodos(status === "authenticated");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin");
    }
  }, [status, router]);

  const handleCreateTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    const success = await createTodo(newTodoTitle);
    if (success) setNewTodoTitle("");
    setIsCreating(false);
  };

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/signin" });
  };

  if (status === "loading" || isLoading) {
    return <LoadingSpinner />;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader userName={session.user.name || "User"} onSignOut={handleSignOut} />

        <TodoForm
          value={newTodoTitle}
          onChange={setNewTodoTitle}
          onSubmit={handleCreateTodo}
          isCreating={isCreating}
        />

        {error && <ErrorAlert message={error} />}

        {todos.length > 0 && (
          <FilterTabs
            currentFilter={filter}
            onFilterChange={setFilter}
            totalCount={todos.length}
            activeCount={todos.filter((t) => !t.completed).length}
            completedCount={todos.filter((t) => t.completed).length}
          />
        )}

        <TodoList
          todos={todos}
          filter={filter}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />

        {todos.length > 0 && (
          <TodoStats
            totalCount={todos.length}
            completedCount={todos.filter((t) => t.completed).length}
            activeCount={todos.filter((t) => !t.completed).length}
          />
        )}
      </div>
    </div>
  );
}
