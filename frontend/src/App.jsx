
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
} from "react-router-dom";
import {
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  ListTodo,
  X,
  LoaderCircle,
  Check,
  AlertCircle,
} from "lucide-react";

import API from "./api/axios";
import "./App.css";

function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    "Something went wrong. Please try again."
  );
}

// Notification component
function Notification({ notification, clearNotification }) {
  if (!notification) return null;

  return (
    <div className={`notification ${notification.type}`}>
      {notification.type === "success" ? (
        <CheckCircle2 size={19} />
      ) : (
        <AlertCircle size={19} />
      )}

      <span>{notification.message}</span>

      <button
        type="button"
        className="notification-close"
        onClick={clearNotification}
        aria-label="Close notification"
      >
        <X size={17} />
      </button>
    </div>
  );
}

// Registration page
function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/users/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <div className="auth-icon">
          <ListTodo size={29} />
        </div>

        <h1>Create your account</h1>
        <p className="auth-subtitle">
          Start organizing your tasks today.
        </p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Email Address</label>
            <input
              id="register-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              name="password"
              type="password"
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm-password">Confirm Password</label>
            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              placeholder="Enter password again"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
          </div>

          <button className="primary-button full-button" disabled={loading}>
            {loading ? (
              <>
                <LoaderCircle className="spin" size={18} />
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

// Login page
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await API.post("/users/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <div className="auth-icon">
          <ListTodo size={29} />
        </div>

        <h1>Welcome back</h1>
        <p className="auth-subtitle">
          Sign in to manage your daily tasks.
        </p>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button className="primary-button full-button" disabled={loading}>
            {loading ? (
              <>
                <LoaderCircle className="spin" size={18} />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Create account</Link>
        </p>
      </div>
    </AuthLayout>
  );
}

// Shared authentication layout
function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="brand-mark">
          <Check size={21} />
        </div>
        <span>TaskFlow</span>
      </div>

      {children}

      <p className="auth-copyright">
        Stay organized. Get things done.
      </p>
    </div>
  );
}

// Protected route
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}

// Dashboard
function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
  });

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const notify = (message, type = "success") => {
    setNotification({ message, type });
  };

  // Load profile and tasks from backend
  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [profileResponse, taskResponse] = await Promise.all([
        API.get("/users/profile"),
        API.get("/tasks"),
      ]);

      const profile = profileResponse.data.user;

      setUser(profile);
      localStorage.setItem("user", JSON.stringify({
        id: profile._id,
        name: profile.name,
        email: profile.email,
      }));

      setTasks(taskResponse.data.tasks || []);
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const openAddForm = () => {
    setEditingTask(null);
    setForm({
      title: "",
      description: "",
      dueDate: "",
    });
    setShowForm(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  // Create or update task
  const handleSaveTask = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      notify("Please enter a task title.", "error");
      return;
    }

    try {
      setSaving(true);

      const taskData = {
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate || null,
      };

      if (editingTask) {
        const response = await API.put(
          `/tasks/${editingTask._id}`,
          taskData
        );

        setTasks((previous) =>
          previous.map((task) =>
            task._id === editingTask._id ? response.data.task : task
          )
        );

        notify("Task updated successfully.");
      } else {
        const response = await API.post("/tasks", taskData);

        setTasks((previous) => [response.data.task, ...previous]);

        notify("Task created successfully.");
      }

      closeForm();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  // Toggle task completion
  const handleToggleTask = async (task) => {
    try {
      const response = await API.patch(
        `/tasks/${task._id}/completion`,
        { isCompleted: !task.isCompleted }
      );

      setTasks((previous) =>
        previous.map((item) =>
          item._id === task._id ? response.data.task : item
        )
      );

      notify(
        response.data.task.isCompleted
          ? "Task marked as completed."
          : "Task marked as incomplete."
      );
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  };

  // Delete task only after server confirms success
  const handleDeleteTask = async () => {
    if (!showDeleteConfirm) return;

    try {
      await API.delete(`/tasks/${showDeleteConfirm._id}`);

      setTasks((previous) =>
        previous.filter((task) => task._id !== showDeleteConfirm._id)
      );

      setShowDeleteConfirm(null);
      notify("Task deleted successfully.");
    } catch (error) {
      notify(getErrorMessage(error), "error");
      setShowDeleteConfirm(null);
    }
  };

  const completedCount = tasks.filter((task) => task.isCompleted).length;
  const pendingCount = tasks.length - completedCount;

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && !task.isCompleted) ||
      (filter === "completed" && task.isCompleted);

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const isOverdue = (date, completed) => {
    if (!date || completed) return false;

    const due = new Date(`${new Date(date).toISOString().slice(0, 10)}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return due < today;
  };

  return (
    <div className="dashboard-page">
      <header className="topbar">
        <Link to="/dashboard" className="dashboard-brand">
          <div className="brand-mark">
            <Check size={21} />
          </div>
          <span>TaskFlow</span>
        </Link>

        <div className="topbar-right">
          <div className="user-info">
            <div className="user-avatar">
              {(user.name || "U").charAt(0).toUpperCase()}
            </div>
            <span>{user.name || "User"}</span>
          </div>

          <button className="logout-button" onClick={logout}>
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="dashboard-container">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>Hello, {user.name || "there"}!</h1>
            <p className="welcome-text">
              Plan your day and keep track of what matters.
            </p>
          </div>

          <button className="primary-button add-button" onClick={openAddForm}>
            <Plus size={19} />
            Add New Task
          </button>
        </section>

        <Notification
          notification={notification}
          clearNotification={() => setNotification(null)}
        />

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon total-icon">
              <ClipboardList size={22} />
            </div>
            <div>
              <p>Total Tasks</p>
              <h2>{tasks.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon pending-icon">
              <Clock size={22} />
            </div>
            <div>
              <p>Pending</p>
              <h2>{pendingCount}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon completed-icon">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <p>Completed</p>
              <h2>{completedCount}</h2>
            </div>
          </div>
        </section>

        <section className="tasks-section">
          <div className="tasks-heading">
            <div>
              <h2>My Tasks</h2>
              <p>Manage and organize your activities.</p>
            </div>

            <div className="search-box">
              <input
                type="search"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-tabs">
            {[
              ["all", "All Tasks"],
              ["pending", "Pending"],
              ["completed", "Completed"],
            ].map(([value, label]) => (
              <button
                key={value}
                className={filter === value ? "filter-tab active" : "filter-tab"}
                onClick={() => setFilter(value)}
              >
                {label}
                {value === "all" && <span>{tasks.length}</span>}
                {value === "pending" && <span>{pendingCount}</span>}
                {value === "completed" && <span>{completedCount}</span>}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-area">
              <LoaderCircle className="spin" size={30} />
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <ListTodo size={34} />
              </div>

              <h3>
                {search
                  ? "No matching tasks"
                  : tasks.length === 0
                    ? "No tasks yet"
                    : "Nothing in this category"}
              </h3>

              <p>
                {search
                  ? "Try another search term."
                  : "Create a task to get your day organized."}
              </p>

              {tasks.length === 0 && !search && (
                <button className="primary-button" onClick={openAddForm}>
                  <Plus size={18} />
                  Create your first task
                </button>
              )}
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article
                  className={`task-card ${task.isCompleted ? "task-done" : ""}`}
                  key={task._id}
                >
                  <button
                    className="completion-button"
                    onClick={() => handleToggleTask(task)}
                    title={task.isCompleted ? "Mark as pending" : "Mark as completed"}
                    aria-label={task.isCompleted ? "Mark as pending" : "Mark as completed"}
                  >
                    {task.isCompleted ? (
                      <CheckCircle2 size={23} />
                    ) : (
                      <Circle size={23} />
                    )}
                  </button>

                  <div className="task-content">
                    <h3>{task.title}</h3>

                    {task.description && (
                      <p className="task-description">{task.description}</p>
                    )}

                    <div className="task-meta">
                      {task.dueDate && (
                        <span
                          className={
                            isOverdue(task.dueDate, task.isCompleted)
                              ? "due-date overdue"
                              : "due-date"
                          }
                        >
                          <CalendarDays size={14} />
                          {formatDate(task.dueDate)}
                          {isOverdue(task.dueDate, task.isCompleted) && " · Overdue"}
                        </span>
                      )}

                      <span className={task.isCompleted ? "status-done" : "status-pending"}>
                        {task.isCompleted ? "Completed" : "Pending"}
                      </span>
                    </div>
                  </div>

                  <div className="task-actions">
                    <button
                      className="icon-button edit-action"
                      onClick={() => openEditForm(task)}
                      title="Edit task"
                      aria-label="Edit task"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="icon-button delete-action"
                      onClick={() => setShowDeleteConfirm(task)}
                      title="Delete task"
                      aria-label="Delete task"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="dashboard-footer">
          TaskFlow · Stay organized. Get things done.
        </footer>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={closeForm}>
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="task-modal-title"
          >
            <div className="modal-heading">
              <div>
                <h2 id="task-modal-title">
                  {editingTask ? "Edit Task" : "Create New Task"}
                </h2>
                <p>Enter the details of your task below.</p>
              </div>

              <button className="icon-button" onClick={closeForm} aria-label="Close">
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSaveTask}>
              <div className="form-group">
                <label htmlFor="task-title">Task Title *</label>
                <input
                  id="task-title"
                  type="text"
                  placeholder="What do you need to do?"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  required
                  maxLength={150}
                />
              </div>

              <div className="form-group">
                <label htmlFor="task-description">Description</label>
                <textarea
                  id="task-description"
                  placeholder="Add more details about this task..."
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="task-date">Due Date</label>
                <input
                  id="task-date"
                  type="date"
                  value={form.dueDate}
                  onChange={(e) =>
                    setForm({ ...form, dueDate: e.target.value })
                  }
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <LoaderCircle className="spin" size={17} />
                      Saving...
                    </>
                  ) : editingTask ? (
                    "Save Changes"
                  ) : (
                    "Create Task"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div
          className="modal-backdrop"
          onClick={() => setShowDeleteConfirm(null)}
        >
          <div
            className="confirm-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="delete-confirm-icon">
              <Trash2 size={25} />
            </div>

            <h2>Delete this task?</h2>
            <p>
              Are you sure you want to delete "{showDeleteConfirm.title}"?
              This action cannot be undone.
            </p>

            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() => setShowDeleteConfirm(null)}
              >
                Cancel
              </button>

              <button className="danger-button" onClick={handleDeleteTask}>
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Main application
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route
          path="/register"
          element={
            localStorage.getItem("token") ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Register />
            )
          }
        />

        <Route
          path="/login"
          element={
            localStorage.getItem("token") ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
