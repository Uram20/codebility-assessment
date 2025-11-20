import { promises as fs } from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const TODOS_FILE = path.join(DATA_DIR, "todos.json");

export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
}

export interface Todo {
  id: string;
  userId: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

// Read users from file
async function readUsers(): Promise<User[]> {
  await ensureDataDir();
  try {
    const data = await fs.readFile(USERS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Write users to file
async function writeUsers(users: User[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

// Read todos from file
async function readTodos(): Promise<Todo[]> {
  await ensureDataDir();
  try {
    const data = await fs.readFile(TODOS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Write todos to file
async function writeTodos(todos: Todo[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(TODOS_FILE, JSON.stringify(todos, null, 2));
}

// User operations
export async function getUserByEmail(email: string): Promise<User | null> {
  const users = await readUsers();
  return users.find((u) => u.email === email) || null;
}

export async function createUser(
  email: string,
  name: string,
  password: string
): Promise<User> {
  const users = await readUsers();
  
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user: User = {
    id: uuidv4(),
    email,
    name,
    password: hashedPassword,
  };

  users.push(user);
  await writeUsers(users);

  return user;
}

export async function comparePasswords(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// Todo operations
export async function getTodosByUserId(userId: string): Promise<Todo[]> {
  const todos = await readTodos();
  return todos.filter((t) => t.userId === userId);
}

export async function createTodo(
  userId: string,
  title: string
): Promise<Todo> {
  const todos = await readTodos();
  const todo: Todo = {
    id: uuidv4(),
    userId,
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(todo);
  await writeTodos(todos);

  return todo;
}

export async function updateTodo(
  todoId: string,
  userId: string,
  updates: Partial<Pick<Todo, "title" | "completed">>
): Promise<Todo | null> {
  const todos = await readTodos();
  const index = todos.findIndex((t) => t.id === todoId && t.userId === userId);

  if (index === -1) {
    return null;
  }

  todos[index] = { ...todos[index], ...updates };
  await writeTodos(todos);

  return todos[index];
}

export async function deleteTodo(
  todoId: string,
  userId: string
): Promise<boolean> {
  const todos = await readTodos();
  const filteredTodos = todos.filter(
    (t) => !(t.id === todoId && t.userId === userId)
  );

  if (filteredTodos.length === todos.length) {
    return false;
  }

  await writeTodos(filteredTodos);
  return true;
}
