"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<Todo | null>(null);
  const [error, setError] = useState("");

  const refresh = async () => {
    try {
      setError("");
      setTodos(await client.findTodos(filter));
    } catch (err) {
      setError(String(err));
    }
  };

  useEffect(() => {
    refresh();
  }, [filter]);

  const save = async () => {
    if (!title.trim()) return;

    try {
      if (editing) {
        await client.updateTodo({
          ...editing,
          title: title.trim(),
        });
      } else {
        await client.createTodo(title.trim());
      }

      setTitle("");
      setEditing(null);
      await refresh();
    } catch (err) {
      setError(String(err));
    }
  };

  const toggle = async (todo: Todo) => {
    try {
      await client.updateTodo({
        ...todo,
        completed: !todo.completed,
      });

      await refresh();
    } catch (err) {
      setError(String(err));
    }
  };

  const remove = async (id: string) => {
    try {
      await client.deleteTodo(id);
      await refresh();
    } catch (err) {
      setError(String(err));
    }
  };

  return (
    <section className="mb-4">
      <h2>Todos CRUD</h2>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Todo title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={save}
        >
          {editing ? "Update Todo" : "Add Todo"}
        </button>

        {editing && (
          <button
            className="btn btn-secondary"
            onClick={() => {
              setEditing(null);
              setTitle("");
            }}
          >
            Cancel
          </button>
        )}
      </div>

      <label htmlFor="todo-filter">Filter Todos</label>

      <select
        id="todo-filter"
        className="form-select mb-3"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="">All</option>
        <option value="true">Completed</option>
        <option value="false">Incomplete</option>
      </select>

      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="list-group-item d-flex align-items-center gap-2"
          >
            <input
              type="checkbox"
              className="form-check-input"
              checked={todo.completed}
              onChange={() => toggle(todo)}
            />

            <span
              className={`flex-grow-1 ${
                todo.completed
                  ? "text-decoration-line-through"
                  : ""
              }`}
            >
              {todo.title}
            </span>

            <button
              className="btn btn-warning btn-sm"
              onClick={() => {
                setEditing(todo);
                setTitle(todo.title);
              }}
            >
              Edit
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => remove(todo._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="text-muted mt-3">No todos found.</p>
      )}
    </section>
  );
}
