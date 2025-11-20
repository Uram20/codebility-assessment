import { useState, useEffect } from "react";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export function useTodos(isAuthenticated: boolean) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      fetchTodos();
    }
  }, [isAuthenticated]);

  const fetchTodos = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/todos");
      if (response.ok) {
        const data = await response.json();
        setTodos(data);
      } else {
        setError("Failed to fetch todos");
      }
    } catch (err) {
      setError("An error occurred while fetching todos");
    } finally {
      setIsLoading(false);
    }
  };

  const createTodo = async (title: string) => {
    if (!title.trim()) return false;

    setError("");

    try {
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      if (response.ok) {
        const todo = await response.json();
        setTodos([todo, ...todos]);
        return true;
      } else {
        setError("Failed to create todo");
        return false;
      }
    } catch (err) {
      setError("An error occurred while creating todo");
      return false;
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });

      if (response.ok) {
        const updatedTodo = await response.json();
        setTodos(todos.map((todo) => (todo.id === id ? updatedTodo : todo)));
      } else {
        setError("Failed to update todo");
      }
    } catch (err) {
      setError("An error occurred while updating todo");
    }
  };

  const updateTodo = async (id: string, newTitle: string) => {
    if (!newTitle.trim()) {
      setError("Title cannot be empty");
      return false;
    }

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle.trim() }),
      });

      if (response.ok) {
        const updatedTodo = await response.json();
        setTodos(todos.map((todo) => (todo.id === id ? updatedTodo : todo)));
        return true;
      } else {
        setError("Failed to update todo");
        return false;
      }
    } catch (err) {
      setError("An error occurred while updating todo");
      return false;
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setTodos(todos.filter((todo) => todo.id !== id));
      } else {
        setError("Failed to delete todo");
      }
    } catch (err) {
      setError("An error occurred while deleting todo");
    }
  };

  return {
    todos,
    isLoading,
    error,
    setError,
    createTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
  };
}
