import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import api from "../../api/api";

const empty = {
  title: "",
  description: "",
  instructor: "",
  category: "Programming",
  duration: "",
  image: "",
};

export default function AdminCourses() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [edit, setEdit] = useState(null);

  const load = () => {
    api.get("/courses").then((r) => {
      setItems(r.data);
    });
  };

  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    try {
      if (edit) {
        await api.put(`/courses/${edit}`, form);
      } else {
        await api.post("/courses", form);
      }

      setForm(empty);
      setEdit(null);
      load();
    } catch (error) {
      console.error("Error saving course:", error);
      alert("Failed to save course");
    }
  };

  const del = async (id) => {
    if (confirm("Delete this course and its lessons?")) {
      try {
        await api.delete(`/courses/${id}`);
        load();
      } catch (error) {
        console.error("Error deleting course:", error);
        alert("Failed to delete course");
      }
    }
  };

  const handleEdit = (course) => {
    setEdit(course._id);

    setForm(
      Object.fromEntries(
        Object.keys(empty).map((key) => [key, course[key] || ""])
      )
    );
  };

  const handleChange = (key, value) => {
    setForm({
      ...form,
      [key]: value,
    });
  };

  const handleCancel = () => {
    setEdit(null);
    setForm(empty);
  };

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <h3>🎓 Admin</h3>

          <a href="/admin/dashboard">Dashboard</a>
          <a href="/admin/courses">Courses</a>
          <a href="/admin/lessons">Lessons</a>
          <a href="/admin/quizzes">Quizzes</a>
          <a href="/admin/users">Users</a>
          <a href="/admin/enrollments">Enrollments</a>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          <h1>Courses</h1>

          {/* Create / Edit Course */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h2>{edit ? "Edit Course" : "Create Course"}</h2>

            {Object.keys(empty).map((key) => (
              <div className="field" key={key}>
                <label>
                  {key[0].toUpperCase() + key.slice(1)}
                </label>

                <input
                  value={form[key]}
                  onChange={(e) =>
                    handleChange(key, e.target.value)
                  }
                />
              </div>
            ))}

            <button
              className="btn primary"
              onClick={save}
            >
              {edit ? "Update" : "Create"}
            </button>

            {edit && (
              <button
                className="btn ghost"
                style={{ marginLeft: 8 }}
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>

          {/* Courses List */}
          <div className="grid">
            {items.map((course) => (
              <div
                className="card"
                key={course._id}
              >
                <span className="badge">
                  {course.category}
                </span>

                <h3>{course.title}</h3>

                <p className="muted">
                  {course.description}
                </p>

                <button
                  className="btn ghost"
                  onClick={() => handleEdit(course)}
                >
                  Edit
                </button>

                <button
                  className="btn danger"
                  style={{ marginLeft: 8 }}
                  onClick={() => del(course._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}