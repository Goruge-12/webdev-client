"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { api } from "../../../account/api";
import { useAccount } from "../../../account/AccountContext";

type Quiz = {
  _id: string;
  title: string;
  points: number;
  due: string;
  published: boolean;
};

type Grade = {
  quizId: string;
  score: number | null;
  total: number;
  count: number;
  date: string | null;
};

type Student = {
  _id: string;
  username: string;
  firstName: string;
  lastName: string;
  grades: Grade[];
};

type Gradebook = {
  faculty: boolean;
  quizzes: Quiz[];
  students: Student[];
};

function percentage(grades: Grade[]) {
  const submitted = grades.filter(
    (grade) => grade.score !== null
  );

  const earned = submitted.reduce(
    (sum, grade) => sum + (grade.score ?? 0), 0
  );

  const possible = submitted.reduce(
    (sum, grade) => sum + grade.total, 0
  );

  return possible > 0
    ? `${((earned / possible) * 100).toFixed(2)}%`
    : "—";
}

function formatDate(value: string | null) {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString();
}

export default function Grades() {
  const { cid } = useParams<{ cid: string }>();
  const { currentUser, loading } = useAccount();

  const [data, setData] = useState<Gradebook | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    if (!currentUser || !cid) return;

    api.get<Gradebook>(`/courses/${cid}/grades`)
      .then((response) => {
        if (active) {
          setData(response.data);
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to retrieve grades.");
        }
      });

    return () => {
      active = false;
    };
  }, [cid, currentUser]);

  if (loading) return <p>Loading account...</p>;

  if (!currentUser) {
    return <Link href="/account/signin">Please sign in</Link>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!data) return <p>Loading grades...</p>;

  const student = data.students[0];

  return (
    <div id="wd-grades-screen">
      <h1>{data.faculty ? "Gradebook" : "Grades"}</h1>

      {!data.faculty && student && (
        <div className="wd-grade-summary">
          <h3>
            Grades for{" "}
            {student.firstName || student.username}
            {" "}
            {student.lastName}
          </h3>

          <div className="wd-grade-total">
            {percentage(student.grades)}
          </div>

          <p>Total graded quiz score</p>
        </div>
      )}

      {data.quizzes.length === 0 ? (
        <p>No quizzes available.</p>
      ) : data.faculty ? (
        <div className="wd-grade-table-container">
          <table className="wd-grade-table">
            <thead>
              <tr>
                <th>Student Name</th>

                {data.quizzes.map((quiz) => (
                  <th key={quiz._id}>
                    <Link
                      href={`/courses/${cid}/quizzes/${quiz._id}`}
                    >
                      {quiz.title}
                    </Link>

                    <small>
                      Out of {quiz.points}
                      {!quiz.published && " · Unpublished"}
                    </small>
                  </th>
                ))}

                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {data.students.map((person) => (
                <tr key={person._id}>
                  <td>
                    <strong>
                      {[person.firstName, person.lastName]
                        .filter(Boolean)
                        .join(" ") || person.username}
                    </strong>

                    <small>{person.username}</small>
                  </td>

                  {data.quizzes.map((quiz) => {
                    const grade = person.grades.find(
                      (g) => g.quizId === quiz._id
                    );

                    return (
                      <td key={quiz._id}>
                        {grade && grade.score !== null
                          ? `${grade.score}/${grade.total}`
                          : "—"}

                        {!!grade?.count && (
                          <small>
                            Attempts: {grade.count}
                          </small>
                        )}
                      </td>
                    );
                  })}

                  <td>
                    <strong>
                      {percentage(person.grades)}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {data.students.length === 0 && (
            <p>No students enrolled in this course.</p>
          )}
        </div>
      ) : (
        <div className="wd-grade-table-container">
          <table className="wd-grade-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Due</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Attempts</th>
                <th>Score</th>
              </tr>
            </thead>

            <tbody>
              {data.quizzes.map((quiz) => {
                const grade = student?.grades.find(
                  (g) => g.quizId === quiz._id
                );

                const submitted =
                  grade && grade.score !== null;

                return (
                  <tr key={quiz._id}>
                    <td>
                      <Link
                        href={`/courses/${cid}/quizzes/${quiz._id}`}
                      >
                        {quiz.title}
                      </Link>
                    </td>

                    <td>{formatDate(quiz.due)}</td>

                    <td>
                      {formatDate(grade?.date ?? null)}
                    </td>

                    <td>
                      <span
                        className={
                          submitted
                            ? "wd-grade-submitted"
                            : "wd-grade-pending"
                        }
                      >
                        {submitted
                          ? "Submitted"
                          : "Not submitted"}
                      </span>
                    </td>

                    <td>{grade?.count ?? 0}</td>

                    <td>
                      {submitted
                        ? `${grade.score}/${grade.total}`
                        : `—/${quiz.points}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
