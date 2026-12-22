
import { useState, useEffect } from "react";
import "./App.css";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  Search,
  Settings,
  Info,
  BookOpen,
  Star,
  Bell
} from "lucide-react";

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    phone: "",
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
  if (!message) return;

  const timer = setTimeout(() => {
    setMessage("");
  }, 3000);

  return () => clearTimeout(timer);
}, [message]);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ name: "", email: "", course: "", phone: "" });
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setStudents(students.map((student) =>
        student.id === editId ? { ...form, id: editId } : student
      ));
      setMessage("Student updated successfully!");
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
      setMessage("Student registered successfully!");
    }

    resetForm();
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      phone: student.phone,
    });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== id));
      setMessage("Student deleted successfully!");
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const courses = new Set(students.map((student) => student.course)).size;

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
  <GraduationCap size={42} strokeWidth={1.8} />
</div>
          <h2>Student<br />Manager</h2>
        </div>

        
<nav>
  <a className="nav-link active" href="#">
    <LayoutDashboard size={18} /> Dashboard
  </a>
  <a className="nav-link" href="#records">
    <Users size={18} /> Students
  </a>
  <a className="nav-link" href="#records">
    <Search size={18} /> Search
  </a>
  <a className="nav-link" href="#">
    <Settings size={18} /> Settings
  </a>
  <a className="nav-link" href="#">
    <Info size={18} /> About
  </a>
</nav>


        <div className="sidebar-footer">
          <BookOpen size={36} />
          <p>Learn · Grow · Excel</p>
        </div>
      </aside>

      <main className="main-content">
        <div className="topbar">
          <input
            className="top-search"
            placeholder="⌕  Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="profile">A</div>
        </div>

       {message && <div className="notification">{message}</div>}
        <section className="welcome-banner">
          <div>
            <h1>Student Management System</h1>
            <p>Manage Students Effortlessly</p>
          </div>
          <div className="banner-icon">
  <GraduationCap size={65} strokeWidth={1.5} />
</div>
        </section>

        <section className="stats">
          <div className="stat-card blue">
            <span><Users size={30} /></span>
            <div><p>Total Students</p><h2>{students.length}</h2></div>
          </div>
          <div className="stat-card green">
            <span><BookOpen size={30} /></span>
            <div><p>Courses</p><h2>{courses}</h2></div>
          </div>
          <div className="stat-card violet">
            <span><Star size={30} /></span>
            <div><p>Active</p><h2>{students.length}</h2></div>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel form-panel">
            <h2>{editId !== null ? "Edit Student" : "Register Student"}</h2>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />

              <select
                name="course"
                value={form.course}
                onChange={handleChange}
                required
              >
                <option value="">Select Course</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Engineering">Engineering</option>
                <option value="Business Administration">Business Administration</option>
              </select>

              <button className="register-btn" type="submit">
                {editId !== null ? "Update Student" : "Register Student"}
              </button>

              <button className="reset-btn" type="button" onClick={resetForm}>
                Reset
              </button>
            </form>
          </div>

          <div className="panel records-panel" id="records">
            <div className="records-heading">
              <h2>Student Records ({students.length})</h2>
              <input
                className="record-search"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Course</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="5">No student records found.</td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.phone}</td>
                        <td>{student.course}</td>
                        <td className="actions">
                          <button onClick={() => handleEdit(student)}>Edit</button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
