"use client";

import { useEffect, useState } from "react";
import { getStatus } from "./client";

export default function Connection() {
  const [status, setStatus] = useState<{
    mongo: boolean;
    configured: boolean;
  } | null>(null);

  const [error, setError] = useState("");

  const checkConnection = async () => {
    try {
      setError("");
      setStatus(await getStatus());
    } catch (err) {
      setStatus(null);
      setError(String(err));
    }
  };

  useEffect(() => {
    checkConnection();
  }, []);

  return (
    <section className="mb-4">
      <h2>MongoDB Connection</h2>

      <div className="card p-3">
        <p>
          MongoDB:{" "}
          <strong>
            {status
              ? status.mongo
                ? "Connected"
                : "Disconnected"
              : "Checking connection"}
          </strong>
        </p>

        <p>
          DATABASE_CONNECTION_STRING:{" "}
          {status
            ? status.configured
              ? "Configured"
              : "Not configured"
            : "Unknown"}
        </p>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        <button
          className="btn btn-primary"
          onClick={checkConnection}
        >
          Check Connection
        </button>
      </div>
    </section>
  );
}
