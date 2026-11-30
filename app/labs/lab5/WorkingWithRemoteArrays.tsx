"use client";

import { useState } from "react";
import { LAB5_API } from "./client";

export default function WorkingWithRemoteArrays() {
  const [id, setId] = useState(1);
  const [title, setTitle] = useState("Updated Task");
  const [description, setDescription] = useState("Updated Description");

  return (
    <div id="wd-working-with-remote-arrays">
      <h3>Working with Remote Arrays</h3>

      <h4>Retrieving Arrays</h4>
      <a id="wd-retrieve-todos" href={`${LAB5_API}/todos`}
        target="_blank" rel="noreferrer">Get All Todos</a>

      <h4 className="mt-3">Retrieving an Item from an Array</h4>
      <input type="number" className="form-control mb-2" value={id}
        onChange={(e) => setId(Number(e.target.value))} />
      <a id="wd-retrieve-todo" href={`${LAB5_API}/todos/${id}`}
        target="_blank" rel="noreferrer">Get Todo {id}</a>

      <h4 className="mt-3">Filtering Arrays</h4>
      <a id="wd-retrieve-completed-todos" className="btn btn-success me-2"
        href={`${LAB5_API}/todos?completed=true`}
        target="_blank" rel="noreferrer">Completed Todos</a>
      <a id="wd-retrieve-incomplete-todos" className="btn btn-secondary"
        href={`${LAB5_API}/todos?completed=false`}
        target="_blank" rel="noreferrer">Incomplete Todos</a>

      <h4 className="mt-3">Creating New Items in an Array</h4>
      <a id="wd-create-todo" className="btn btn-primary"
        href={`${LAB5_API}/todos/create`}
        target="_blank" rel="noreferrer">Create Todo</a>

      <h4 className="mt-3">Updating an Item in an Array</h4>
      <input className="form-control mb-2" value={title}
        onChange={(e) => setTitle(e.target.value)} />
      <a id="wd-update-todo" className="btn btn-warning"
        href={`${LAB5_API}/todos/${id}/title/${encodeURIComponent(title)}`}
        target="_blank" rel="noreferrer">Update Todo Title</a>

      <h4 className="mt-3">Updating Todo Description</h4>
      <input className="form-control mb-2" value={description}
        onChange={(e) => setDescription(e.target.value)} />
      <a className="btn btn-warning"
        href={`${LAB5_API}/todos/${id}/description/${encodeURIComponent(description)}`}
        target="_blank" rel="noreferrer">Update Description</a>

      <h4 className="mt-3">Updating Todo Completion</h4>
      <a className="btn btn-success me-2"
        href={`${LAB5_API}/todos/${id}/completed/true`}
        target="_blank" rel="noreferrer">Complete Todo</a>
      <a className="btn btn-secondary"
        href={`${LAB5_API}/todos/${id}/completed/false`}
        target="_blank" rel="noreferrer">Incomplete Todo</a>

      <h4 className="mt-3">Removing Items from an Array</h4>
      <a id="wd-delete-todo" className="btn btn-danger"
        href={`${LAB5_API}/todos/${id}/delete`}
        target="_blank" rel="noreferrer">Delete Todo {id}</a>

      <hr />
    </div>
  );
}
