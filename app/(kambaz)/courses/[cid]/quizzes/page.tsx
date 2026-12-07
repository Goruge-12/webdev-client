"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  FaCheckCircle,
  FaRegCircle,
  FaEllipsisV,
  FaRocket,
  FaPlus,
} from "react-icons/fa";
import { api } from "../../../account/api";
import { useAccount } from "../../../account/AccountContext";
import type { Quiz } from "./types";

function formatDate(value: string) {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
}

function availability(q: Quiz) {
  if (q.until && Date.parse(q.until) < Date.now()) {
    return "Closed";
  }

  if (q.available && Date.parse(q.available) > Date.now()) {
    return `Not available until ${formatDate(q.available)}`;
  }

  return "Available";
}

export default function Quizzes() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser, loading } = useAccount();

  const faculty = currentUser?.role === "FACULTY";

  const [items, setItems] = useState<Quiz[]>([]);
  const [sort, setSort] =
    useState<"title" | "due" | "available">("title");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [menu, setMenu] = useState<string | null>(null);

  const base = `/courses/${cid}/quizzes`;

  const load = async () => {
    try {
      const response = await api.get(
        `/courses/${cid}/quizzes`
      );

      setItems(response.data);
      setError("");
    } catch {
      setError("Unable to load quizzes.");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      void load();
    }
  }, [cid, currentUser]);

  const createQuiz = async () => {
    setBusy(true);

    try {
      const { data } = await api.post(
        `/courses/${cid}/quizzes`
      );

      router.push(`${base}/${data._id}?mode=edit`);
    } catch {
      setError("Unable to create quiz.");
    } finally {
      setBusy(false);
    }
  };

  const togglePublished = async (q: Quiz) => {
    try {
      await api.put(`/quizzes/${q._id}`, {
        published: !q.published,
      });

      setMenu(null);
      await load();
    } catch {
      setError("Unable to update publishing status.");
    }
  };

  const deleteQuiz = async (q: Quiz) => {
    if (!confirm(`Delete "${q.title}"?`)) return;

    try {
      await api.delete(`/quizzes/${q._id}`);
      setMenu(null);
      await load();
    } catch {
      setError("Unable to delete quiz.");
    }
  };

  if (loading) return <p>Loading account...</p>;

  if (!currentUser) {
    return <Link href="/account/signin">Please sign in</Link>;
  }

  const sorted = [...items].sort((a, b) =>
    a[sort].localeCompare(b[sort])
  );

  return (
    <div id="wd-quizzes-screen">
      <div className="wd-quiz-toolbar">
        <h1>Quizzes</h1>

        <div className="wd-quiz-toolbar-actions">
          <label htmlFor="wd-quiz-sort">Sort by:</label>

          <select
            id="wd-quiz-sort"
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as typeof sort)
            }
          >
            <option value="title">Name</option>
            <option value="due">Due Date</option>
            <option value="available">Available Date</option>
          </select>

          {faculty && (
            <button
              className="wd-quiz-primary"
              disabled={busy}
              onClick={createQuiz}
            >
              <FaPlus /> Quiz
            </button>
          )}
        </div>
      </div>

      {error && (
        <p className="wd-quiz-error" role="alert">
          {error}
        </p>
      )}

      <section className="wd-quiz-group">
        <div className="wd-quiz-group-heading">
          Assignment Quizzes
          <span>{items.length}</span>
        </div>

        {fetching ? (
          <p className="wd-quiz-empty">Loading quizzes...</p>
        ) : sorted.length === 0 ? (
          <p className="wd-quiz-empty">
            No quizzes to display.
            {faculty && " Click + Quiz to create one."}
          </p>
        ) : (
          sorted.map((q) => (
            <div
              key={q._id}
              className={`wd-quiz-row ${
                q.published ? "wd-quiz-published" : ""
              }`}
            >
              <FaRocket className="wd-quiz-row-icon" />

              <div className="wd-quiz-row-content">
                <Link
                  className="wd-quiz-title"
                  href={`${base}/${q._id}`}
                >
                  {q.title}
                </Link>

                <div className="wd-quiz-meta">
                  <strong>{availability(q)}</strong>
                  <span>Due {formatDate(q.due)}</span>
                  <span>{q.points} pts</span>
                  <span>
                    {q.questions.length} Questions
                  </span>
                </div>

                {!faculty && q.lastAttempt && (
                  <div className="wd-quiz-score">
                    Last score: {q.lastAttempt.score}/
                    {q.lastAttempt.total}
                  </div>
                )}
              </div>

              {faculty && (
                <div className="wd-quiz-row-actions">
                  <button
                    className={`wd-quiz-icon-button ${
                      q.published
                        ? "wd-published-icon"
                        : "wd-unpublished-icon"
                    }`}
                    title={
                      q.published
                        ? "Unpublish quiz"
                        : "Publish quiz"
                    }
                    aria-label={
                      q.published
                        ? "Unpublish quiz"
                        : "Publish quiz"
                    }
                    onClick={() => togglePublished(q)}
                  >
                    {q.published
                      ? <FaCheckCircle />
                      : <FaRegCircle />}
                  </button>

                  <div className="wd-quiz-menu-container">
                    <button
                      className="wd-quiz-icon-button"
                      aria-label="Quiz options"
                      aria-expanded={menu === q._id}
                      onClick={() =>
                        setMenu(
                          menu === q._id ? null : q._id
                        )
                      }
                    >
                      <FaEllipsisV />
                    </button>

                    {menu === q._id && (
                      <div className="wd-quiz-menu">
                        <Link
                          href={`${base}/${q._id}?mode=edit`}
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => togglePublished(q)}
                        >
                          {q.published
                            ? "Unpublish"
                            : "Publish"}
                        </button>

                        <button
                          onClick={() => deleteQuiz(q)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </section>
    </div>
  );
}
