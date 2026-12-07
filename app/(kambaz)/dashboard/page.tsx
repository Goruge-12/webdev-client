"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "../account/AccountContext";
import { api } from "../account/api";
import CourseCard from "./CourseCard";
import CourseImagePicker from "./CourseImagePicker";
import { useCourseStore, type Course } from "./useCourseStore";



const emptyForm = {
  image: "/images/reactjs.jpg",
  name: "",
  description: "",
  number: "",
  startDate: "2026-09-01",
};

export default function Dashboard() {
  const {currentUser, loading}=useAccount();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !currentUser) {
      router.replace("/account/signin");
    }
  }, [loading, currentUser, router]);
  const faculty=currentUser?.role==="FACULTY";
  const [catalog,setCatalog]=useState<Course[]>([]);
  const [all,setAll]=useState(false);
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
    if(!currentUser)return;
    fetchCourses().catch(() => {
      setError("Unable to retrieve courses.");
    });
  }, [fetchCourses,currentUser]);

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
      image: course.image ?? "/images/reactjs.jpg",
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

  if (loading || !currentUser) {
    return null;
  }

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1>
      <div style={{ marginBottom: "12px", color: "#666" }}>
        Welcome, <strong>{currentUser?.username}</strong>
        {" — "}
        {faculty ? "Faculty" : "Student"}
      </div>
      <hr />

      {error && <div className="alert alert-danger">{error}</div>}

      {faculty && <section className="wd-dashboard-form">
      <h3>{editingId ? "Edit Course" : "New Course"}</h3>
      <div className="wd-dashboard-form-fields">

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

      <CourseImagePicker
        key={editingId ?? "new-course"}
        image={form.image}
        onChange={image =>
          setForm(previous => ({ ...previous, image }))
        }
      />

      </div>
      <div className="wd-dashboard-form-actions">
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
          + Add Course
        </button>
      )}

      </div>
      </section>}
      {!faculty && currentUser && <button onClick={async()=>{setCatalog((await api.get("/courses/catalog")).data);setAll(!all);}}> {all?"My Courses":"All Courses"}</button>}
      <hr />
      <h2 id="wd-dashboard-published">
        {all ? "All Courses" : faculty ? "My Courses" : "Published Courses"} ({all ? catalog.length : courses.length})
      </h2>
      <hr />

      <div id="wd-dashboard-courses">
        <div className="wd-dashboard-grid">
          {(all?catalog:courses).map((course) => (
            <div key={course._id} className="wd-dashboard-grid-item">
              <CourseCard
                id={course._id}
                title={course.name}
                subtitle={course.description}
                image={course.image ?? "/images/reactjs.jpg"}
                published={course.published !== false}
                onEdit={faculty?()=>handleEdit(course):undefined}
                onDelete={faculty?()=>handleDelete(course._id):undefined}
              />
              {!faculty && all && <button onClick={async()=>{await api.put(`/enrollments/${course._id}`,{enrolled:!courses.some(c=>c._id===course._id)});await fetchCourses();}}>{courses.some(c=>c._id===course._id)?"Unenroll":"Enroll"}</button>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
