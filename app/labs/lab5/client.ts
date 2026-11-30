import axios from "axios";

export const HTTP_SERVER =
  process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";

export const LAB5_API = `${HTTP_SERVER}/lab5`;

export const fetchWelcome = async () =>
  (await axios.get(`${LAB5_API}/welcome`)).data;

export const fetchAssignment = async () =>
  (await axios.get(`${LAB5_API}/assignment`)).data;

export const fetchTodos = async () =>
  (await axios.get(`${LAB5_API}/todos`)).data;

export const createTodo = async () =>
  (await axios.get(`${LAB5_API}/todos/create`)).data;

export const deleteTodo = async (id: number) =>
  (await axios.get(`${LAB5_API}/todos/${id}/delete`)).data;

export const updateTodoTitle = async (id: number, title: string) =>
  (await axios.get(
    `${LAB5_API}/todos/${id}/title/${encodeURIComponent(title)}`
  )).data;

export const updateTodoCompleted = async (id: number, completed: boolean) =>
  (await axios.get(
    `${LAB5_API}/todos/${id}/completed/${completed}`
  )).data;
