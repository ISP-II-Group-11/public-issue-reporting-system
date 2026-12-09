import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";

const STORAGE_KEY = "badulla_civic_reports_v1";

const INITIAL_REPORTS = [
  {
    id: "RPT-101",
    title: "Broken Streetlights Near Central Market",
    category: "Streetlight",
    location: "Badulla Town Market Rd",
    ward: "Ward 03",
    reportedBy: "Nimal Perera",
    phone: "077-4521890",
    priority: "High",
    status: "Pending",
    date: "2026-12-07",
    description: "Four consecutive streetlights along the main market stretch have been off for 4 nights, creating safety hazards for pedestrians.",
    adminNote: ""
  },
  {
    id: "RPT-102",
    title: "Main Water Pipeline Leakage",
    category: "Water Supply",
    location: "Station Road, Badulla",
    ward: "Ward 01",
    reportedBy: "Fathima Rizvi",
    phone: "071-8893412",
    priority: "Critical",
    status: "In Progress",
    date: "2026-12-06",
    description: "High-pressure underground pipe leak flooding the pedestrian walkway near the main bus terminal.",
    adminNote: "Maintenance crew dispatched on Dec 07 morning."
  },
  {
    id: "RPT-103",
    title: "Overflowing Public Waste Bins",
    category: "Sanitation",
    location: "Spring Valley Lane",
    ward: "Ward 05",
    reportedBy: "Kavinda Silva",
    phone: "076-3319024",
    priority: "Medium",
    status: "Pending",
    date: "2026-12-08",
    description: "Garbage collection has been delayed for 3 days near the community junction.",
    adminNote: ""
  },
  {
    id: "RPT-104",
    title: "Deep Potholes Near School Junction",
    category: "Roads",
    location: "Lower Street, Badulla",
    ward: "Ward 02",
    reportedBy: "Tharindu Jayasuriya",
    phone: "075-9920145",
    priority: "High",
    status: "Resolved",
    date: "2026-12-04",
    description: "Large potholes causing traffic congestion during morning school hours.",
    adminNote: "Asphalt patching completed and verified."
  },
  {
    id: "RPT-105",
    title: "Blocked Storm Water Drain",
    category: "Drainage",
    location: "Kandy Road, Badulla",
    ward: "Ward 04",
    reportedBy: "Suresh Kumara",
    phone: "070-6123498",
    priority: "High",
    status: "In Progress",
    date: "2026-12-08",
    description: "Drainage channel clogged with silt and plastic debris, causing waterlogging during evening rain.",
    adminNote: "Clearing unit assigned."
  }
];

const STATUS_BADGE = {
  Pending: { bg: "#fef3c7", text: "#b45309", dot: "#f59e0b" },
  "In Progress": { bg: "#dbeafe", text: "#1d4ed8", dot: "#3b82f6" },
  Resolved: { bg: "#dcfce7", text: "#15803d", dot: "#22c55e" }
};

const PRIORITY_BADGE = {
  Critical: { bg: "#fee2e2", text: "#b91c1c" },
  High: { bg: "#ffedd5", text: "#c2410c" },
  Medium: { bg: "#e0f2fe", text: "#0369a1" },
  Low: { bg: "#f1f5f9", text: "#475569" }
};

function CitizenReportPage({ onAddReport }) {
  const [form, setForm] = useState({
    title: "",
    category: "Roads",
    location: "",
    ward: "Ward 01",
    reportedBy: "",
    phone: "",
    priority: "Medium",
    description: ""
  });
  const [submittedId, setSubmittedId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim()) return;

    const created = onAddReport(form);
    setSubmittedId(created.id);
    setForm({
      title: "",
      category: "Roads",
      location: "",
      ward: "Ward 01",
      reportedBy: "",
      phone: "",
      priority: "Medium",
      description: ""
    });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", padding: "28px 20px" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        {/* Top Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "24px" }}>≡ƒÅ¢∩╕Å</span>
            <div>
              <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 800 }}>Badulla Citizen Problem Portal</h2>
              <small style={{ color: "#64748b" }}>Report local civic issues directly to municipal teams</small>
            </div>
          </div>

          <Link
            to="/login"
            style={{
              padding: "8px 14px",
              background: "#0f172a",
              color: "#fff",
              textDecoration: "none",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: 600
            }}
          >
            Admin Login ΓåÆ
          </Link>
        </div>

        {submittedId && (
          <div
            style={{
              background: "#dcfce7",
              border: "1px solid #86efac",
              color: "#166534",
              padding: "14px 16px",
              borderRadius: "12px",
              marginBottom: "18px",
              fontSize: "14px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px"
            }}
          >
            <div>
              <strong>Report Submitted!</strong> Reference ID: <strong>{submittedId}</strong>. It is now visible in the Admin Dashboard.
            </div>
            <button
              onClick={() => setSubmittedId("")}
              style={{ border: "none", background: "transparent", color: "#166534", fontWeight: 700, cursor: "pointer" }}
            >
              Γ£ò
            </button>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            background: "#fff",
            padding: "28px",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.05)"
          }}
        >
          <h3 style={{ margin: "0 0 18px", fontSize: "18px" }}>Submit a Public Problem</h3>

          <div style={{ display: "grid", gap: "14px" }}>
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Problem Title *</label>
              <input
                required
                type="text"
                placeholder="e.g., Streetlight out near bus stop"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", background: "#fff" }}
                >
                  <option value="Roads">Roads</option>
                  <option value="Water Supply">Water Supply</option>
                  <option value="Streetlight">Streetlight</option>
                  <option value="Sanitation">Sanitation</option>
                  <option value="Drainage">Drainage</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Ward</label>
                <select
                  value={form.ward}
                  onChange={(e) => setForm({ ...form, ward: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", background: "#fff" }}
                >
                  {["Ward 01", "Ward 02", "Ward 03", "Ward 04", "Ward 05"].map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Urgency</label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", background: "#fff" }}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Exact Location / Street *</label>
              <input
                required
                type="text"
                placeholder="e.g., Market Road, Badulla"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Your Name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={form.reportedBy}
                  onChange={(e) => setForm({ ...form, reportedBy: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Phone Number</label>
                <input
                  type="text"
                  placeholder="07X-XXXXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>Problem Description</label>
              <textarea
                rows="4"
                placeholder="Provide details to help the field team locate and resolve the issue..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", resize: "vertical" }}
              />
            </div>
          </div>

          <button
            type="submit"
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #059669, #0f766e)",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            Submit Problem Report
          </button>
        </form>
      </div>
    </div>
  );
}

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("admin@badulla.gov.lk");
  const [password, setPassword] = useState("Admin@123");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    if (email.trim().toLowerCase() === "admin@badulla.gov.lk" && password === "Admin@123") {
      onLogin({ name: "Municipal Admin", email: email.trim(), role: "System Administrator" });
      navigate("/dashboard");
    } else {
      setError("Invalid credentials. Use admin@badulla.gov.lk / Admin@123");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", background: "#f8fafc" }}>
      <div
        style={{
          background: "linear-gradient(135deg, #064e3b 0%, #0f766e 55%, #115e59 100%)",
          color: "#fff",
          padding: "48px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}
      >
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.12)", padding: "8px 14px", borderRadius: "999px", fontSize: "13px", fontWeight: 600 }}>
            <span>≡ƒÅ¢∩╕Å</span> Badulla Civic Portal
          </div>
          <h1 style={{ fontSize: "34px", lineHeight: 1.2, marginTop: "28px", marginBottom: "14px", fontWeight: 800 }}>
            Public Problem Reporting & Resolution System
          </h1>
          <p style={{ color: "#ccfbf1", fontSize: "15px", lineHeight: 1.6, maxWidth: "440px" }}>
            Centralized administrative command center to monitor citizen complaints, assign field teams, and track civic infrastructure resolution in real time.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginTop: "32px" }}>
          {[
            { label: "Avg. Response", value: "< 4 hrs" },
            { label: "Active Wards", value: "12 Wards" },
            { label: "Resolution Rate", value: "91.4%" }
          ].map((item) => (
            <div key={item.label} style={{ background: "rgba(255,255,255,0.1)", padding: "14px", borderRadius: "10px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700 }}>{item.value}</div>
              <div style={{ fontSize: "12px", color: "#99f6e4", marginTop: "2px" }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "32px" }}>
        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "#fff",
            padding: "36px",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
            border: "1px solid #e2e8f0"
          }}
        >
          <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 700, color: "#0f172a" }}>Welcome back</h2>
          <p style={{ margin: "6px 0 22px", fontSize: "14px", color: "#64748b" }}>Sign in to access the Admin Control Panel</p>

          {error && (
            <div style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#b91c1c", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px" }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: "14px" }}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>Official Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "11px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", outline: "none" }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "#334155" }}>Password</label>
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{ background: "none", border: "none", color: "#0f766e", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", padding: "11px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px", outline: "none" }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #059669, #0f766e)",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(13, 148, 136, 0.25)"
            }}
          >
            Sign In to Dashboard ΓåÆ
          </button>

          <div style={{ marginTop: "14px", textAlign: "center" }}>
            <Link to="/report" style={{ fontSize: "13px", color: "#0f766e", fontWeight: 600, textDecoration: "none" }}>
              ΓåÉ Go to Citizen Problem Reporting Form
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

function DashboardPage({ user, reports, onUpdateReport, onCreateReport, onResetDemo, onLogout }) {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("overview");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const [noteInput, setNoteInput] = useState("");
  const [showNewModal, setShowNewModal] = useState(false);
  const [newForm, setNewForm] = useState({
    title: "",
    category: "Roads",
    location: "",
    ward: "Ward 01",
    reportedBy: "",
    phone: "",
    priority: "Medium",
    description: ""
  });

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  const openReportDrawer = (report) => {
    setSelectedReport(report);
    setNoteInput(report.adminNote || "");
  };

  const handleUpdate = (id, newStatus, updatedNote) => {
    onUpdateReport(id, newStatus, updatedNote);
    if (selectedReport?.id === id) {
      setSelectedReport((prev) => ({
        ...prev,
        status: newStatus,
        adminNote: updatedNote !== undefined ? updatedNote : prev.adminNote
      }));
    }
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!newForm.title.trim() || !newForm.location.trim()) return;
    onCreateReport(newForm);
    setNewForm({
      title: "",
      category: "Roads",
      location: "",
      ward: "Ward 01",
      reportedBy: "",
      phone: "",
      priority: "Medium",
      description: ""
    });
    setShowNewModal(false);
  };

  const total = reports.length;
  const pending = reports.filter((r) => r.status === "Pending").length;
  const inProgress = reports.filter((r) => r.status === "In Progress").length;
  const resolved = reports.filter((r) => r.status === "Resolved").length;

  const categories = ["All", ...new Set(reports.map((r) => r.category))];

  const filteredReports = reports.filter((r) => {
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    const matchCategory = categoryFilter === "All" || r.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q) ||
      r.reportedBy.toLowerCase().includes(q);
    return matchStatus && matchCategory && matchSearch;
  });

  const kpiCards = [
    { title: "Total Complaints", value: total, sub: "Auto-saved in browser", icon: "≡ƒôï", accent: "#0f766e", bg: "#f0fdfa" },
    { title: "Pending Review", value: pending, sub: "Awaiting team assignment", icon: "ΓÅ│", accent: "#d97706", bg: "#fffbeb" },
    { title: "In Progress", value: inProgress, sub: "Field teams working", icon: "≡ƒÜº", accent: "#2563eb", bg: "#eff6ff" },
    { title: "Resolved Issues", value: resolved, sub: `${total ? Math.round((resolved / total) * 100) : 0}% completion rate`, icon: "Γ£à", accent: "#16a34a", bg: "#f0fdf4" }
  ];

  const categoryStats = ["Streetlight", "Water Supply", "Sanitation", "Roads", "Drainage"].map((cat) => {
    const count = reports.filter((r) => r.category === cat).length;
    return { name: cat, count, pct: total ? Math.round((count / total) * 100) : 0 };
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9", color: "#0f172a" }}>
      <aside
        style={{
          width: "250px",
          background: "#0f172a",
          color: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "24px 16px",
          flexShrink: 0
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "0 10px 24px", borderBottom: "1px solid #1e293b" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>
              ≡ƒÅ¢∩╕Å
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>CivicAdmin</div>
              <div style={{ fontSize: "11px", color: "#94a3b8" }}>Badulla Municipal</div>
            </div>
          </div>

          <nav style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
            {[
              { id: "overview", label: "Dashboard Overview", icon: "≡ƒôè" },
              { id: "reports", label: "Manage Reports", icon: "≡ƒùé∩╕Å" },
              { id: "analytics", label: "Category Insights", icon: "≡ƒôê" }
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "11px 14px",
                    borderRadius: "8px",
                    border: "none",
                    background: active ? "#1e293b" : "transparent",
                    color: active ? "#34d399" : "#cbd5e1",
                    fontWeight: active ? 600 : 500,
                    fontSize: "14px",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}

            <Link
              to="/report"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "11px 14px",
                borderRadius: "8px",
                color: "#99f6e4",
                textDecoration: "none",
                fontSize: "14px",
                marginTop: "6px"
              }}
            >
              <span>≡ƒô¥</span>
              <span>Citizen Form</span>
            </Link>
          </nav>
        </div>

        <div style={{ background: "#1e293b", padding: "14px", borderRadius: "10px" }}>
          <div style={{ fontSize: "13px", fontWeight: 600 }}>{user?.name}</div>
          <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "12px" }}>{user?.email}</div>
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "8px",
              background: "#ef4444",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Sign Out
          </button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: "28px 32px", overflowX: "hidden" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>Public Problem Control Center</h1>
            <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#64748b" }}>
              Monitor incoming citizen reports, log new complaints, and track ward resolution progress.
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={onResetDemo}
              style={{
                padding: "9px 14px",
                background: "#fff",
                color: "#475569",
                border: "1px solid #cbd5e1",
                borderRadius: "9px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Reset Demo
            </button>
            <button
              onClick={() => setShowNewModal(true)}
              style={{
                padding: "10px 16px",
                background: "#0f766e",
                color: "#fff",
                border: "none",
                borderRadius: "9px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(15, 118, 110, 0.25)"
              }}
            >
              + New Report
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "16px", marginBottom: "24px" }}>
          {kpiCards.map((card) => (
            <div
              key={card.title}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "14px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start"
              }}
            >
              <div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#64748b" }}>{card.title}</div>
                <div style={{ fontSize: "30px", fontWeight: 800, color: "#0f172a", margin: "6px 0 4px" }}>{card.value}</div>
                <div style={{ fontSize: "12px", color: card.accent, fontWeight: 500 }}>{card.sub}</div>
              </div>
              <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: card.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                {card.icon}
              </div>
            </div>
          ))}
        </div>

        {(activeNav === "overview" || activeNav === "analytics") && (
          <div style={{ background: "#fff", padding: "20px 24px", borderRadius: "14px", border: "1px solid #e2e8f0", marginBottom: "24px" }}>
            <h3 style={{ margin: "0 0 14px", fontSize: "16px", fontWeight: 700 }}>Reports by Infrastructure Category</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
              {categoryStats.map((c) => (
                <div key={c.name} style={{ background: "#f8fafc", padding: "12px 14px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>
                    <span>{c.name}</span>
                    <span style={{ color: "#0f766e" }}>{c.count} ({c.pct}%)</span>
                  </div>
                  <div style={{ width: "100%", height: "7px", background: "#e2e8f0", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ width: `${c.pct}%`, height: "100%", background: "#0f766e", borderRadius: "999px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            background: "#fff",
            padding: "16px 20px",
            borderRadius: "14px 14px 0 0",
            border: "1px solid #e2e8f0",
            borderBottom: "none",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px"
          }}
        >
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["All", "Pending", "In Progress", "Resolved"].map((tab) => {
              const active = statusFilter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "8px",
                    border: active ? "1px solid #0f766e" : "1px solid #e2e8f0",
                    background: active ? "#0f766e" : "#f8fafc",
                    color: active ? "#fff" : "#475569",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", background: "#fff" }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="≡ƒöì Search ID, issue, location, citizen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ minWidth: "250px", padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
            />
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: "0 0 14px 14px", border: "1px solid #e2e8f0", overflowX: "auto", boxShadow: "0 4px 12px rgba(15, 23, 42, 0.03)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", textAlign: "left", color: "#475569", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                <th style={{ padding: "14px 16px" }}>Report ID</th>
                <th style={{ padding: "14px 16px" }}>Issue & Location</th>
                <th style={{ padding: "14px 16px" }}>Category</th>
                <th style={{ padding: "14px 16px" }}>Priority</th>
                <th style={{ padding: "14px 16px" }}>Status</th>
                <th style={{ padding: "14px 16px" }}>Quick Update</th>
                <th style={{ padding: "14px 16px" }}>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ padding: "28px", textAlign: "center", color: "#64748b" }}>
                    No reports match your current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredReports.map((r) => {
                  const st = STATUS_BADGE[r.status] || { bg: "#f1f5f9", text: "#334155", dot: "#64748b" };
                  const pr = PRIORITY_BADGE[r.priority] || { bg: "#f1f5f9", text: "#334155" };
                  return (
                    <tr key={r.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "14px 16px", fontWeight: 700, color: "#0f766e" }}>{r.id}</td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ fontWeight: 600, color: "#0f172a" }}>{r.title}</div>
                        <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}>
                          ≡ƒôì {r.location} ΓÇó {r.ward}
                        </div>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ background: "#f1f5f9", padding: "4px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: 600, color: "#334155" }}>
                          {r.category}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ background: pr.bg, color: pr.text, padding: "4px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: 700 }}>
                          {r.priority}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: st.bg, color: st.text, padding: "5px 11px", borderRadius: "999px", fontSize: "12px", fontWeight: 600 }}>
                          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: st.dot }}></span>
                          {r.status}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <select
                          value={r.status}
                          onChange={(e) => handleUpdate(r.id, e.target.value)}
                          style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px", background: "#fff", cursor: "pointer" }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <button
                          onClick={() => openReportDrawer(r)}
                          style={{
                            padding: "6px 12px",
                            background: "#f0fdfa",
                            color: "#0f766e",
                            border: "1px solid #99f6e4",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: 600,
                            cursor: "pointer"
                          }}
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </main>

      {showNewModal && (
        <div
          onClick={() => setShowNewModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 60
          }}
        >
          <form
            onSubmit={handleModalSubmit}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "500px",
              background: "#fff",
              borderRadius: "16px",
              padding: "24px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ margin: 0, fontSize: "18px" }}>Log New Citizen Problem</h3>
              <button type="button" onClick={() => setShowNewModal(false)} style={{ border: "none", background: "none", fontSize: "18px", cursor: "pointer" }}>
                Γ£ò
              </button>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Problem Title *</label>
                <input
                  required
                  type="text"
                  placeholder="e.g., Fallen tree blocking Passara Road"
                  value={newForm.title}
                  onChange={(e) => setNewForm({ ...newForm, title: e.target.value })}
                  style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Category</label>
                  <select
                    value={newForm.category}
                    onChange={(e) => setNewForm({ ...newForm, category: e.target.value })}
                    style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  >
                    <option value="Roads">Roads</option>
                    <option value="Water Supply">Water Supply</option>
                    <option value="Streetlight">Streetlight</option>
                    <option value="Sanitation">Sanitation</option>
                    <option value="Drainage">Drainage</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Priority</label>
                  <select
                    value={newForm.priority}
                    onChange={(e) => setNewForm({ ...newForm, priority: e.target.value })}
                    style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "10px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Location *</label>
                  <input
                    required
                    type="text"
                    placeholder="Street or landmark"
                    value={newForm.location}
                    onChange={(e) => setNewForm({ ...newForm, location: e.target.value })}
                    style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Ward</label>
                  <select
                    value={newForm.ward}
                    onChange={(e) => setNewForm({ ...newForm, ward: e.target.value })}
                    style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  >
                    {["Ward 01", "Ward 02", "Ward 03", "Ward 04", "Ward 05"].map((w) => (
                      <option key={w} value={w}>{w}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Citizen Name</label>
                  <input
                    type="text"
                    placeholder="Reporter name"
                    value={newForm.reportedBy}
                    onChange={(e) => setNewForm({ ...newForm, reportedBy: e.target.value })}
                    style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Phone</label>
                  <input
                    type="text"
                    placeholder="07X-XXXXXXX"
                    value={newForm.phone}
                    onChange={(e) => setNewForm({ ...newForm, phone: e.target.value })}
                    style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>Description</label>
                <textarea
                  rows="3"
                  placeholder="Describe the issue clearly..."
                  value={newForm.description}
                  onChange={(e) => setNewForm({ ...newForm, description: e.target.value })}
                  style={{ width: "100%", padding: "9px 11px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", resize: "vertical" }}
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "18px" }}>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                style={{ padding: "9px 14px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer", fontWeight: 600 }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{ padding: "9px 16px", borderRadius: "8px", border: "none", background: "#0f766e", color: "#fff", cursor: "pointer", fontWeight: 600 }}
              >
                Submit Report
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedReport && (
        <div
          onClick={() => setSelectedReport(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.45)",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 50
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "440px",
              background: "#fff",
              height: "100%",
              padding: "28px",
              overflowY: "auto",
              boxShadow: "-10px 0 30px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid #e2e8f0" }}>
                <div>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#0f766e" }}>{selectedReport.id}</span>
                  <h3 style={{ margin: "2px 0 0", fontSize: "18px" }}>Complaint Inspection</h3>
                </div>
                <button
                  onClick={() => setSelectedReport(null)}
                  style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", cursor: "pointer", fontSize: "16px" }}
                >
                  Γ£ò
                </button>
              </div>

              <div style={{ marginTop: "20px" }}>
                <h4 style={{ margin: "0 0 8px", fontSize: "16px", color: "#0f172a" }}>{selectedReport.title}</h4>
                <p style={{ margin: "0 0 18px", fontSize: "14px", lineHeight: 1.6, color: "#475569", background: "#f8fafc", padding: "12px", borderRadius: "8px" }}>
                  {selectedReport.description}
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", fontSize: "13px", marginBottom: "20px" }}>
                  <div style={{ padding: "10px", border: "1px solid #e2e8f0", borderRadius: "8px" }}>
                    <div style={{ color: "#64748b", fontSize: "11px" }}>Citizen Name</div>
                    <div style={{ fontWeight: 600, marginTop: "2px" }}>{selectedReport.reportedBy}</div>
                  </div>
                  <div style={{ padding: "10px", border: "1px solid #e2e8f0", borderRadius: "8px" }}>
                    <div style={{ color: "#64748b", fontSize: "11px" }}>Contact Phone</div>
                    <div style={{ fontWeight: 600, marginTop: "2px" }}>{selectedReport.phone}</div>
                  </div>
                  <div style={{ padding: "10px", border: "1px solid #e2e8f0", borderRadius: "8px" }}>
                    <div style={{ color: "#64748b", fontSize: "11px" }}>Location & Ward</div>
                    <div style={{ fontWeight: 600, marginTop: "2px" }}>{selectedReport.location} ({selectedReport.ward})</div>
                  </div>
                  <div style={{ padding: "10px", border: "1px solid #e2e8f0", borderRadius: "8px" }}>
                    <div style={{ color: "#64748b", fontSize: "11px" }}>Submitted Date</div>
                    <div style={{ fontWeight: 600, marginTop: "2px" }}>{selectedReport.date}</div>
                  </div>
                </div>

                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>Update Status</label>
                <select
                  value={selectedReport.status}
                  onChange={(e) => handleUpdate(selectedReport.id, e.target.value, noteInput)}
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", marginBottom: "16px", fontSize: "14px" }}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>

                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>Admin Action Remarks</label>
                <textarea
                  rows="3"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Enter field team notes or resolution summary..."
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", resize: "vertical" }}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "24px", paddingTop: "16px", borderTop: "1px solid #e2e8f0" }}>
              <button
                onClick={() => {
                  handleUpdate(selectedReport.id, selectedReport.status, noteInput);
                  setSelectedReport(null);
                }}
                style={{
                  flex: 1,
                  padding: "11px",
                  background: "#0f766e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                Save Updates
              </button>
              <button
                onClick={() => setSelectedReport(null)}
                style={{
                  padding: "11px 16px",
                  background: "#f1f5f9",
                  color: "#334155",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_REPORTS;
    } catch {
      return INITIAL_REPORTS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  }, [reports]);

  const handleCreateReport = (formData) => {
    const nextNum = 101 + reports.length;
    const created = {
      id: `RPT-${nextNum}`,
      title: formData.title.trim(),
      category: formData.category,
      location: formData.location.trim(),
      ward: formData.ward,
      reportedBy: formData.reportedBy.trim() || "Walk-in Citizen",
      phone: formData.phone.trim() || "N/A",
      priority: formData.priority,
      status: "Pending",
      date: new Date().toISOString().slice(0, 10),
      description: formData.description.trim() || "No additional description provided.",
      adminNote: ""
    };
    setReports((prev) => [created, ...prev]);
    return created;
  };

  const handleUpdateReport = (id, newStatus, updatedNote) => {
    setReports((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: newStatus, adminNote: updatedNote !== undefined ? updatedNote : item.adminNote }
          : item
      )
    );
  };

  const handleResetDemo = () => {
    setReports(INITIAL_REPORTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_REPORTS));
  };

  const isAdmin = Boolean(user);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/report" element={<CitizenReportPage onAddReport={handleCreateReport} />} />
        <Route path="/login" element={<LoginPage onLogin={setUser} />} />
        <Route
          path="/dashboard"
          element={
            isAdmin ? (
              <DashboardPage
                user={user}
                reports={reports}
                onUpdateReport={handleUpdateReport}
                onCreateReport={handleCreateReport}
                onResetDemo={handleResetDemo}
                onLogout={() => setUser(null)}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/report" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
