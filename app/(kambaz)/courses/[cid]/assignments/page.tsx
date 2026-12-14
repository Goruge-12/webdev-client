"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import AssignmentItem from "./AssignmentItem";
import * as client from "./client";
import type { Assignment } from "./client";

export default function Assignments() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();

  const [assignments, setAssignments] =
    useState<Assignment[]>([]);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    client.findAssignmentsForCourse(cid)
      .then(setAssignments)
      .catch(() => setError("Unable to retrieve assignments."));
  }, [cid]);

  const remove = async (aid: string) => {
    if (!window.confirm("Delete this assignment?")) return;

    try {
      await client.deleteAssignment(aid);
      setAssignments((previous) =>
        previous.filter((a) => a._id !== aid)
      );
    } catch {
      setError("Unable to delete assignment.");
    }
  };

  const filtered = assignments.filter((assignment) =>
    assignment.title.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (
    <div id="wd-assignments">
      {error && (
        <div className="alert alert-danger">{error}</div>
      )}

      <input
        id="wd-search-assignment"
        placeholder="Search for Assignments"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />{" "}

      <button id="wd-add-assignment-group">
        + Group
      </button>{" "}

      <button
        id="wd-add-assignment"
        onClick={() =>
          router.push(`/courses/${cid}/assignments/new`)
        }
      >
        + Assignment
      </button>

      <h3 id="wd-assignments-title">
        ASSIGNMENTS 40% of Total
      </h3>

      <ul id="wd-assignment-list">
        {filtered.map((assignment) => (
          <AssignmentItem
            key={assignment._id}
            cid={cid}
            aid={assignment._id}
            title={assignment.title}
            details={`Multiple Modules | ${assignment.points ?? 100} pts`}
            onDelete={() => remove(assignment._id)}
          />
        ))}
      </ul>
    </div>
  );
}
