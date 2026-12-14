"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../client";
import type { Assignment } from "../client";

export default function AssignmentEditor() {
  const { cid, aid } = useParams<{
    cid: string;
    aid: string;
  }>();

  const router = useRouter();
  const isNew = aid === "new";

  const [assignment, setAssignment] = useState<Assignment>({
    _id: "",
    course: cid,
    title: "",
    description: "",
    points: 100,
    dueDate: "",
    availableFrom: "",
    availableUntil: "",
  });

  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;

    client.findAssignmentById(aid)
      .then((data) => {
        if (data.course !== cid) {
          setError("Assignment does not belong to this course.");
          return;
        }
        setAssignment(data);
      })
      .catch(() => setError("Unable to retrieve assignment."))
      .finally(() => setLoading(false));
  }, [aid, cid, isNew]);

  const save = async () => {
    if (!assignment.title.trim()) {
      alert("Enter an assignment name.");
      return;
    }

    try {
      if (isNew) {
        const { _id, ...data } = assignment;
        await client.createAssignment(cid, data);
      } else {
        await client.updateAssignment(assignment);
      }

      router.push(`/courses/${cid}/assignments`);
    } catch {
      alert("Unable to save assignment.");
    }
  };

  if (loading) return <p>Loading assignment...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div id="wd-assignments-editor">
      <h2>Assignment Editor</h2>

      <label htmlFor="wd-name">Assignment Name</label>
      <br />
      <input
        id="wd-name"
        value={assignment.title}
        onChange={(e) => setAssignment({
          ...assignment, title: e.target.value
        })}
      />

      <br />
      <br />

      <label htmlFor="wd-description">Description</label>
      <br />
      <textarea
        id="wd-description"
        rows={5}
        cols={50}
        value={assignment.description ?? ""}
        onChange={(e) => setAssignment({
          ...assignment, description: e.target.value
        })}
      />

      <br />
      <br />

      <table>
        <tbody>
          <tr>
            <td align="right" valign="top">
              <label htmlFor="wd-points">Points</label>
            </td>
            <td>
              <input
                id="wd-points"
                type="number"
                value={assignment.points ?? 100}
                onChange={(e) => setAssignment({
                  ...assignment,
                  points: Number(e.target.value)
                })}
              />
            </td>
          </tr>

          <tr>
            <td align="right" valign="top">
              <label htmlFor="wd-group">
                Assignment Group
              </label>
            </td>
            <td>
              <select
                id="wd-group"
                defaultValue="ASSIGNMENTS"
              >
                <option value="ASSIGNMENTS">
                  ASSIGNMENTS
                </option>
                <option value="QUIZZES">
                  QUIZZES
                </option>
                <option value="EXAMS">
                  EXAMS
                </option>
                <option value="PROJECT">
                  PROJECT
                </option>
              </select>
            </td>
          </tr>

          <tr>
            <td align="right" valign="top">
              <label htmlFor="wd-display-grade-as">
                Display Grade as
              </label>
            </td>
            <td>
              <select
                id="wd-display-grade-as"
                defaultValue="PERCENTAGE"
              >
                <option value="PERCENTAGE">
                  Percentage
                </option>
                <option value="POINTS">
                  Points
                </option>
                <option value="LETTER">
                  Letter Grade
                </option>
              </select>
            </td>
          </tr>

          <tr>
            <td align="right" valign="top">
              <label htmlFor="wd-submission-type">
                Submission Type
              </label>
            </td>
            <td>
              <select
                id="wd-submission-type"
                defaultValue="ONLINE"
              >
                <option value="ONLINE">
                  Online
                </option>
                <option value="PAPER">
                  On Paper
                </option>
                <option value="NONE">
                  No Submission
                </option>
              </select>

              <h4>Online Entry Options</h4>

              <input
                type="checkbox"
                id="wd-text-entry"
              />
              <label htmlFor="wd-text-entry">
                Text Entry
              </label>
              <br />

              <input
                type="checkbox"
                id="wd-website-url"
                defaultChecked
              />
              <label htmlFor="wd-website-url">
                Website URL
              </label>
              <br />

              <input
                type="checkbox"
                id="wd-media-recordings"
              />
              <label htmlFor="wd-media-recordings">
                Media Recordings
              </label>
              <br />

              <input
                type="checkbox"
                id="wd-student-annotation"
              />
              <label htmlFor="wd-student-annotation">
                Student Annotation
              </label>
              <br />

              <input
                type="checkbox"
                id="wd-file-upload"
              />
              <label htmlFor="wd-file-upload">
                File Uploads
              </label>
            </td>
          </tr>

          <tr>
            <td align="right" valign="top">
              <strong>Assign</strong>
            </td>

            <td>
              <label htmlFor="wd-assign-to">
                Assign to
              </label>
              <br />
              <input
                id="wd-assign-to"
                defaultValue="Everyone"
              />

              <br />
              <br />

              <label htmlFor="wd-due-date">
                Due
              </label>
              <br />
              <input
                type="date"
                id="wd-due-date"
                value={assignment.dueDate?.slice(0, 10) ?? ""}
                onChange={(e) => setAssignment({
                  ...assignment,
                  dueDate: e.target.value
                })}
              />

              <br />
              <br />

              <label htmlFor="wd-available-from">
                Available from
              </label>
              <br />
              <input
                type="date"
                id="wd-available-from"
                value={assignment.availableFrom?.slice(0, 10) ?? ""}
                onChange={(e) => setAssignment({
                  ...assignment,
                  availableFrom: e.target.value
                })}
              />

              <br />
              <br />

              <label htmlFor="wd-available-until">
                Until
              </label>
              <br />
              <input
                type="date"
                id="wd-available-until"
                value={assignment.availableUntil?.slice(0, 10) ?? ""}
                onChange={(e) => setAssignment({
                  ...assignment,
                  availableUntil: e.target.value
                })}
              />
            </td>
          </tr>
        </tbody>
      </table>

      <br />

      <Link
        href={`/courses/${cid}/assignments`}
        id="wd-cancel"
      >
        Cancel
      </Link>

      {" "}

      <button
        id="wd-save"
        type="button"
        onClick={save}
      >
        Save
      </button>
    </div>
  );
}
