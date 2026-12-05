import { Search, Bell, Sun, Moon, Menu, Command } from "lucide-react";

export default function Navbar({ title, search, setSearch, theme, toggleTheme, openMobile }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" onClick={openMobile} aria-label="Open menu"><Menu size={20} /></button>
        <div><div className="eyebrow">WORKSPACE / {title.toUpperCase()}</div><h1>{title}</h1></div>
      </div>
      <div className="topbar-actions">
        <label className="global-search">
          <Search size={16} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />
          <kbd><Command size={11} /> K</kbd>
        </label>
        <button className="icon-button theme-button" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="icon-button notification-button" title="Notifications" aria-label="Notifications">
          <Bell size={18} /><i />
        </button>
        <div className="topbar-profile"><div className="avatar avatar-small">A</div><div><strong>Admin</strong><span>Owner</span></div></div>
      </div>
    </header>
  );
}
