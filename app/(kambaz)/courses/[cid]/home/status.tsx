"use client";

import { useEffect, useState } from "react";
import { useAccount } from "../../../account/AccountContext";
import { api } from "../../../account/api";

export default function CourseStatus({
  cid,
}: {
  cid: string;
}) {
  const { currentUser } = useAccount();
  const faculty = currentUser?.role === "FACULTY";

  const [published, setPublished] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!faculty) return;

    api.get(`/courses/${cid}`)
      .then(({ data }) => {
        setPublished(data.published !== false);
      })
      .catch(() => {
        setError("Unable to retrieve course status.");
      });
  }, [cid, faculty]);

  const changeStatus = async (value: boolean) => {
    setSaving(true);
    setError("");

    try {
      const { data } = await api.put(
        `/courses/${cid}/status`,
        { published: value }
      );

      setPublished(data.published !== false);
    } catch {
      setError("Unable to update course status.");
    } finally {
      setSaving(false);
    }
  };

  if (!faculty) return null;

  return (
    <div id="wd-course-status">
      <h2>Course Status</h2>

      {error && (
        <p className="wd-course-status-error">
          {error}
        </p>
      )}

      <div className="wd-course-status-buttons">
        <button
          className={
            published === false
              ? "wd-status-unpublished"
              : ""
          }
          disabled={
            saving ||
            published === null ||
            published === false
          }
          onClick={() => changeStatus(false)}
        >
          {published === false
            ? "⊘ Unpublished"
            : "Unpublish"}
        </button>

        <button
          className={
            published === true
              ? "wd-status-published"
              : ""
          }
          disabled={
            saving ||
            published === null ||
            published === true
          }
          onClick={() => changeStatus(true)}
        >
          {published === true
            ? "✓ Published"
            : "Publish"}
        </button>
      </div>

      <p className="wd-course-status-description">
        {published === null
          ? "Loading course status..."
          : published
          ? "This course is visible to enrolled students."
          : "This course is hidden from students."}
      </p>

      <hr />

      <button disabled>Import Existing Content</button>
      <br />
      <button disabled>Import from Commons</button>
      <br />
      <button disabled>Choose Home Page</button>
      <br />
      <button disabled>View Course Stream</button>
      <br />
      <button disabled>New Announcement</button>
      <br />
      <button disabled>New Analytics</button>
      <br />
      <button disabled>View Course Notifications</button>
    </div>
  );
}
