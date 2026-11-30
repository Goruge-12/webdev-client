"use client";

import { useState } from "react";
import * as client from "./client";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  description?: string;
};

export default function AsynchronousCommunication() {
  const [welcome, setWelcome] = useState("");
  const [assignment, setAssignment] = useState<unknown>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState("");

  const execute = async (action: () => Promise<void>) => {
    try {
      await action();
      setError("");
    } catch {
      setError("Could not communicate with the server.");
    }
  };

  return (
    <div id="wd-asynchronous-communication">
      <h3>Asynchronous Communication</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <h4>Fetching Data with Axios</h4>
      <button className="btn btn-primary"
        onClick={() => execute(async () => {
          setWelcome(await client.fetchWelcome());
        })}>
        Fetch Welcome
      </button>

      <p>{welcome}</p>

      <h4>Fetching Remote Objects</h4>
      <button className="btn btn-primary"
        onClick={() => execute(async () => {
          setAssignment(await client.fetchAssignment());
        })}>
        Fetch Assignment
      </button>

      {assignment !== null &&
        <pre>{JSON.stringify(assignment, null, 2)}</pre>}

      <h4>Fetching Remote Arrays</h4>
      <button className="btn btn-primary me-2"
        onClick={() => execute(async () => {
          setTodos(await client.fetchTodos());
        })}>
        Fetch Todos
      </button>

      <button className="btn btn-success"
        onClick={() => execute(async () => {
          setTodos(await client.createTodo());
        })}>
        Create Todo
      </button>

      <h4 className="mt-3">Updating Remote Arrays</h4>

      <ul className="list-group">
        {todos.map((todo) => (
          <li key={todo.id} className="list-group-item">
            <input type="checkbox" className="form-check-input me-2"
              checked={todo.completed}
              onChange={(e) => {
                const completed = e.target.checked;
                execute(async () => {
                  setTodos(await client.updateTodoCompleted(todo.id, completed));
                });
              }} />

            {todo.title}

            <button className="btn btn-warning btn-sm ms-2"
              onClick={() => {
                const title = window.prompt("Todo title", todo.title);
                if (title?.trim()) {
                  execute(async () => {
                    setTodos(await client.updateTodoTitle(todo.id, title));
                  });
                }
              }}>
              Edit
            </button>

            <button className="btn btn-danger btn-sm ms-2"
              onClick={() => execute(async () => {
                setTodos(await client.deleteTodo(todo.id));
              })}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <hr />
    </div>
  );
}
