"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import { useCourseStore, type Course } from "./useCourseStore";

const emptyForm = {
  name: "",
  description: "",
  number: "",
  startDate: "2026-09-01",
};

export default function Dashboard() {
  const {
    courses,
    fetchCourses,
    addCourse,
    updateCourse,
    deleteCourse,
  } = useCourseStore();

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourses().catch(() => {
      setError("Unable to retrieve courses.");
    });
  }, [fetchCourses]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleAdd = async () => {
    if (!form.name.trim()) return;

    try {
      await addCourse({
        _id: Date.now().toString(),
        ...form,
        image: "/images/reactjs.jpg",
      });
      resetForm();
      setError("");
    } catch {
      setError("Unable to create course.");
    }
  };

  const handleEdit = (course: Course) => {
    setEditingId(course._id);
    setForm({
      name: course.name,
      description: course.description,
      number: course.number,
      startDate: course.startDate || "2026-09-01",
    });
  };

  const handleUpdate = async () => {
    const course = courses.find((c) => c._id === editingId);

    if (!course || !form.name.trim()) return;

    try {
      await updateCourse({ ...course, ...form });
      resetForm();
      setError("");
    } catch {
      setError("Unable to update course.");
    }
  };

  const handleDelete = async (courseId: string) => {
    try {
      await deleteCourse(courseId);
      if (editingId === courseId) resetForm();
      setError("");
    } catch {
      setError("Unable to delete course.");
    }
  };

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1>
      <hr />

      {error && <div className="alert alert-danger">{error}</div>}

      <h3>{editingId ? "Edit Course" : "New Course"}</h3>

      <input id="wd-course-name" className="form-control mb-2"
        placeholder="Course Name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />

      <textarea id="wd-course-description" className="form-control mb-2"
        placeholder="Course Description" value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })} />

      <input id="wd-course-number" className="form-control mb-2"
        placeholder="Course Number" value={form.number}
        onChange={(e) => setForm({ ...form, number: e.target.value })} />

      <input id="wd-course-start-date" type="date"
        className="form-control mb-2" value={form.startDate}
        onChange={(e) => setForm({ ...form, startDate: e.target.value })} />

      {editingId ? (
        <>
          <button id="wd-update-course-click"
            className="btn btn-warning me-2" onClick={handleUpdate}>
            Update
          </button>
          <button className="btn btn-secondary" onClick={resetForm}>
            Cancel
          </button>
        </>
      ) : (
        <button id="wd-add-new-course-click"
          className="btn btn-danger" onClick={handleAdd}>
          Add
        </button>
      )}

      <hr />
      <h2 id="wd-dashboard-published">
        Published Courses ({courses.length})
      </h2>
      <hr />

      <div id="wd-dashboard-courses">
        <div className="row row-cols-1 row-cols-md-3 row-cols-xl-4 g-4">
          {courses.map((course) => (
            <div key={course._id} className="col">
              <CourseCard
                id={course._id}
                title={course.name}
                subtitle={course.description}
                image={course.image || "/images/reactjs.jpg"}
                onEdit={() => handleEdit(course)}
                onDelete={() => handleDelete(course._id)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
