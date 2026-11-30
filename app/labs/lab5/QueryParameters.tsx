"use client";

import { useState } from "react";
import { LAB5_API } from "./client";

const operations = [
  { name: "Addition", operation: "add", symbol: "+" },
  { name: "Subtraction", operation: "subtract", symbol: "-" },
  { name: "Multiplication", operation: "multiply", symbol: "×" },
  { name: "Division", operation: "divide", symbol: "÷" },
];

export default function QueryParameters() {
  const [a, setA] = useState(34);
  const [b, setB] = useState(23);

  return (
    <div id="wd-query-parameters">
      <h3>Query Parameters</h3>

      <input id="wd-query-parameter-a" type="number"
        className="form-control mb-2" value={a}
        onChange={(e) => setA(Number(e.target.value))} />

      <input id="wd-query-parameter-b" type="number"
        className="form-control mb-2" value={b}
        onChange={(e) => setB(Number(e.target.value))} />

      {operations.map((op) => (
        <div key={op.operation}>
          <h4>Calculator {op.name}</h4>
          <a id={`wd-query-${op.operation}`}
            className="btn btn-success mb-2"
            href={`${LAB5_API}/calculator?operation=${op.operation}&a=${a}&b=${b}`}
            target="_blank" rel="noreferrer">
            {a} {op.symbol} {b}
          </a>
        </div>
      ))}

      <hr />
    </div>
  );
}
