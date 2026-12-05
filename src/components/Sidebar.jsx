import {
  LayoutDashboard, Package, Plus, Settings, PanelLeftClose,
  PanelLeftOpen, X, Boxes
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "All products", icon: Package },
  { id: "settings", label: "Settings", icon: Settings }
];

export default function Sidebar({
  page, setPage, collapsed, setCollapsed, mobileOpen, setMobileOpen, onAdd
}) {
  const choose = (id) => {
    setPage(id);
    setMobileOpen(false);
  };

  return (
    <>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""} ${mobileOpen ? "sidebar-mobile-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark"><Boxes size={21} strokeWidth={2.2} /></div>
          {!collapsed && <div className="brand-copy"><strong>northstar</strong><span>PRODUCT STUDIO</span></div>}
          <button className="icon-button sidebar-collapse" onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar">
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
          <button className="icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>

        {!collapsed && <div className="nav-caption">WORKSPACE</div>}
        <nav className="side-nav">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${page === id ? "nav-item-active" : ""}`}
              onClick={() => choose(id)} title={collapsed ? label : undefined}>
              <Icon size={19} />
              {!collapsed && <span>{label}</span>}
              {id === "products" && !collapsed && <span className="nav-pill">CATALOG</span>}
            </button>
          ))}
          <button className="nav-item" onClick={() => { onAdd(); setMobileOpen(false); }} title={collapsed ? "Add product" : undefined}>
            <Plus size={19} />
            {!collapsed && <span>Add product</span>}
          </button>
        </nav>

        {!collapsed && (
          <div className="sidebar-bottom">
            <div className="help-card">
              <div className="help-icon"><Boxes size={17} /></div>
              <strong>Your workspace</strong>
              <p>Manage your catalog from one clear, focused place.</p>
              <button onClick={() => choose("settings")}>Workspace settings <span>↗</span></button>
            </div>
            <div className="sidebar-user">
              <div className="avatar">A</div>
              <div className="sidebar-user-copy"><strong>Administrator</strong><span>Workspace owner</span></div>
              <span className="online-dot" />
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
