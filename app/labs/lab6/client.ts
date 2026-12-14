const SERVER =
  process.env.NEXT_PUBLIC_HTTP_SERVER ||
  "http://localhost:4000";

export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

export interface User {
  _id: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

async function request<T>(
  path: string,
  method = "GET",
  data?: unknown
): Promise<T> {
  const response = await fetch(`${SERVER}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: data === undefined
      ? undefined
      : JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export const getStatus = () =>
  request<{ mongo: boolean; configured: boolean }>(
    "/lab6/status"
  );

export const findTodos = (completed = "") =>
  request<Todo[]>(
    `/lab6/todos${completed ? `?completed=${completed}` : ""}`
  );

export const createTodo = (title: string) =>
  request<Todo>("/lab6/todos", "POST", {
    title,
    completed: false,
  });

export const updateTodo = (todo: Todo) =>
  request<Todo>(`/lab6/todos/${todo._id}`, "PUT", todo);

export const deleteTodo = (id: string) =>
  request(`/lab6/todos/${id}`, "DELETE");

export const findUsers = (role = "", name = "") => {
  const params = new URLSearchParams();

  if (role) params.set("role", role);
  if (name) params.set("name", name);

  return request<User[]>(`/api/users?${params}`);
};

export const findUserById = (id: string) =>
  request<User>(`/api/users/${encodeURIComponent(id)}`);
