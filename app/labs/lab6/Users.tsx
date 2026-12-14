"use client";

import { useEffect, useState } from "react";
import * as client from "./client";
import type { User } from "./client";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [error, setError] = useState("");

  const search = async (
    selectedRole = role,
    selectedName = name
  ) => {
    try {
      setError("");
      setUsers(
        await client.findUsers(selectedRole, selectedName)
      );
    } catch (err) {
      setError(String(err));
    }
  };

  useEffect(() => {
    search("", "");
  }, []);

  const searchById = async () => {
    if (!id.trim()) return;

    try {
      setError("");
      const user = await client.findUserById(id.trim());
      setUsers([user]);
    } catch {
      setUsers([]);
      setError("User not found");
    }
  };

  return (
    <section className="mb-4">
      <h2>Users</h2>

      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Find user by ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={searchById}
        >
          Find User
        </button>
      </div>

      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Search first or last name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={() => {
            setRole("");
            search("", name);
          }}
        >
          Search
        </button>
      </div>

      <select
        className="form-select mb-3"
        value={role}
        onChange={(e) => {
          setRole(e.target.value);
          setName("");
          search(e.target.value, "");
        }}
      >
        <option value="">All Roles</option>
        <option value="STUDENT">Student</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Admin</option>
        <option value="USER">User</option>
        <option value="TA">TA</option>
      </select>

      <button
        className="btn btn-secondary mb-3"
        onClick={() => {
          setRole("");
          setName("");
          setId("");
          search("", "");
        }}
      >
        Show All Users
      </button>

      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user._id}</td>
                <td>{user.username}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>Total users: {users.length}</p>
    </section>
  );
}
