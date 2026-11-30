"use client";

import { useState } from "react";
import { LAB5_API } from "./client";

export default function WorkingWithRemoteObjects() {
  const [title, setTitle] = useState("New Assignment Title");
  const [score, setScore] = useState(100);
  const [name, setName] = useState("New Module Name");
  const [description, setDescription] = useState("New Module Description");

  return (
    <div id="wd-working-with-remote-objects">
      <h3>Working with Remote Objects</h3>

      <h4>Retrieving an Assignment</h4>
      <a id="wd-get-assignment" href={`${LAB5_API}/assignment`}
        target="_blank" rel="noreferrer">Get Assignment</a>

      <h4 className="mt-3">Retrieving Assignment Properties</h4>
      <a id="wd-get-assignment-title" href={`${LAB5_API}/assignment/title`}
        target="_blank" rel="noreferrer">Get Assignment Title</a>

      <h4 className="mt-3">Modifying Assignment Title</h4>
      <input className="form-control mb-2" value={title}
        onChange={(e) => setTitle(e.target.value)} />
      <a className="btn btn-warning"
        href={`${LAB5_API}/assignment/title/${encodeURIComponent(title)}`}
        target="_blank" rel="noreferrer">Update Assignment Title</a>

      <h4 className="mt-3">Modifying Assignment Score</h4>
      <input type="number" className="form-control mb-2" value={score}
        onChange={(e) => setScore(Number(e.target.value))} />
      <a className="btn btn-warning"
        href={`${LAB5_API}/assignment/score/${score}`}
        target="_blank" rel="noreferrer">Update Assignment Score</a>

      <h4 className="mt-3">Completing an Assignment</h4>
      <a className="btn btn-success me-2"
        href={`${LAB5_API}/assignment/completed/true`}
        target="_blank" rel="noreferrer">Complete</a>
      <a className="btn btn-secondary"
        href={`${LAB5_API}/assignment/completed/false`}
        target="_blank" rel="noreferrer">Incomplete</a>

      <h4 className="mt-3">Retrieving a Module</h4>
      <a id="wd-get-module" href={`${LAB5_API}/module`}
        target="_blank" rel="noreferrer">Get Module</a>

      <h4 className="mt-3">Retrieving Module Properties</h4>
      <a id="wd-get-module-name" href={`${LAB5_API}/module/name`}
        target="_blank" rel="noreferrer">Get Module Name</a>

      <h4 className="mt-3">Modifying Module Name</h4>
      <input className="form-control mb-2" value={name}
        onChange={(e) => setName(e.target.value)} />
      <a className="btn btn-warning"
        href={`${LAB5_API}/module/name/${encodeURIComponent(name)}`}
        target="_blank" rel="noreferrer">Update Module Name</a>

      <h4 className="mt-3">Modifying Module Description</h4>
      <input className="form-control mb-2" value={description}
        onChange={(e) => setDescription(e.target.value)} />
      <a className="btn btn-warning"
        href={`${LAB5_API}/module/description/${encodeURIComponent(description)}`}
        target="_blank" rel="noreferrer">Update Module Description</a>

      <hr />
    </div>
  );
}
