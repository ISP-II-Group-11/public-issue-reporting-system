import React, { useState } from "react";

const DEFAULT_NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", path: "/dashboard", badge: null },
  { id: "needs-review", label: "Needs review", path: "/needs-review", badge: 7 },
  { id: "appeals", label: "Appeals", path: "/appeals", badge: 2 },
  { id: "after-photos", label: "After photos", path: "/after-photos", badge: 4 },
  { id: "all-reports", label: "All reports", path: "/all-reports", badge: null },
  { id: "statistics", label: "Statistics", path: "/statistics", badge: null },
  { id: "users", label: "Users", path: "/users", badge: null },
];

function NavIcon({ id }) {
  const props = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: { flexShrink: 0 },
  };

  switch (id) {
    case "dashboard":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "needs-review":
      return (
        <svg {...props}>
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "appeals":
      return (
        <svg {...props}>
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V4s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
      );
    case "after-photos":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="10.5" r="1.5" />
          <path d="m21 15-5-5L5 19" />
        </svg>
      );
    case "all-reports":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="16" y2="17" />
        </svg>
      );
    case "statistics":
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case "users":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Sidebar({
  items = DEFAULT_NAV_ITEMS,
  activePath = "/dashboard",
  onSelect,
  badges = {},
  aiStatus = "Online",
  onSyncAi,
  user = {
    name: "Admin Officer",
    email: "admin@badullamc.lk",
    initials: "AO",
  },
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarBody = (
    <aside className="sidebar">
      <div>
        <div className="sidebar__brand">
          <div className="sidebar__logo">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.2" />
            </svg>
          </div>
          <div>
            <div className="sidebar__title">Badulla MC</div>
            <div className="sidebar__subtitle">Issue reporting admin</div>
          </div>
        </div>

        <div className="sidebar__section-label">MENU</div>

        <nav className="sidebar__nav" aria-label="Admin navigation">
          {items.map((item) => {
            const isActive = activePath === item.path;
            const count = badges[item.id] ?? item.badge;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect?.(item);
                  setMobileOpen(false);
                }}
                className={`sidebar__link ${isActive ? "is-active" : ""}`}
              >
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <NavIcon id={item.id} />
                  <span className="sidebar__link-label">{item.label}</span>
                </span>
                {typeof count === "number" && count > 0 && (
                  <span
                    className={`sidebar__badge ${
                      item.id === "needs-review" ? "is-accent" : ""
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar__footer">
        <div className="sidebar__ai-card">
          <div>
            <div className="sidebar__ai-label">AI service</div>
            <div className="sidebar__ai-status">
              <span>{aiStatus}</span>
              <span className="sidebar__ai-dot" />
            </div>
          </div>
          <button
            type="button"
            onClick={onSyncAi}
            className="sidebar__ai-sync"
            title="Sync AI service"
            aria-label="Sync AI service"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
          </button>
        </div>

        <div className="sidebar__user">
          <div className="sidebar__avatar">{user.initials}</div>
          <div className="sidebar__user-meta">
            <div className="sidebar__user-name">{user.name}</div>
            <div className="sidebar__user-email">{user.email}</div>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <button
        type="button"
        className="sidebar__mobile-toggle"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Toggle navigation menu"
      >
        ☰ Menu
      </button>

      <div className="sidebar__desktop">{sidebarBody}</div>

      {mobileOpen && (
        <div
          className="sidebar__backdrop"
          onClick={() => setMobileOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>{sidebarBody}</div>
        </div>
      )}
    </>
  );
}