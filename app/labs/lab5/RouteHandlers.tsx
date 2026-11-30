"use client";

import { useState } from "react";

export default function RouteHandlers() {
  const [a, setA] = useState(10);
  const [b, setB] = useState(5);
  const [operation, setOperation] = useState("add");

  return (
    <div id="wd-route-handlers">
      <h3>Next.js Route Handlers</h3>

      <h4>Hello Route Handler</h4>
      <a id="wd-next-hello" href="/api/lab5/hello"
        target="_blank" rel="noreferrer">Hello from Next.js</a>

      <h4 className="mt-3">Calculator Route Handler</h4>

      <input type="number" className="form-control mb-2" value={a}
        onChange={(e) => setA(Number(e.target.value))} />

      <input type="number" className="form-control mb-2" value={b}
        onChange={(e) => setB(Number(e.target.value))} />

      <select className="form-select mb-2" value={operation}
        onChange={(e) => setOperation(e.target.value)}>
        <option value="add">Add</option>
        <option value="subtract">Subtract</option>
        <option value="multiply">Multiply</option>
        <option value="divide">Divide</option>
      </select>

      <a id="wd-next-calculator" className="btn btn-primary"
        href={`/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`}
        target="_blank" rel="noreferrer">Calculate</a>

      <hr />
    </div>
  );
}
