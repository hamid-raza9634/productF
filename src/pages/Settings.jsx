import { useEffect, useState } from "react";
import { CheckCircle2, CircleAlert, Database, Moon, Sun, RefreshCw, UserRound, Globe } from "lucide-react";
import { checkApiConnection } from "../services/api";

export default function Settings({ theme, toggleTheme }) {
  const [status, setStatus] = useState("checking");
  const [checking, setChecking] = useState(false);

  const check = async () => {
    setChecking(true);
    setStatus("checking");
    try {
      await checkApiConnection();
      setStatus("connected");
    } catch {
      setStatus("offline");
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => { check(); }, []);

  return <div className="page-content settings-page">
    <section className="page-intro-row"><div><div className="eyebrow">PREFERENCES</div><h2>Settings</h2><p>Manage your workspace preferences and connection status.</p></div></section>
    <div className="settings-grid">
      <section className="panel settings-panel"><div className="settings-section-title"><div className="settings-icon"><UserRound size={18} /></div><div><h3>Workspace profile</h3><p>Basic information for this dashboard.</p></div></div>
        <div className="settings-profile"><div className="avatar avatar-large">A</div><div><strong>Administrator</strong><span>Workspace owner</span></div></div>
        <div className="settings-readonly"><span>Workspace name</span><strong>Northstar Product Studio</strong></div>
        <div className="settings-readonly"><span>Role</span><strong>Administrator</strong></div>
      </section>
      <section className="panel settings-panel"><div className="settings-section-title"><div className="settings-icon"><Sun size={18} /></div><div><h3>Appearance</h3><p>Choose the look that works best for you.</p></div></div>
        <div className="theme-choice-row"><div className="theme-choice"><div className="theme-choice-preview light-preview"><Sun size={20} /></div><div><strong>Light mode</strong><span>Bright and clear</span></div></div>
          <button className={`theme-choice-button ${theme === "light" ? "selected" : ""}`} onClick={() => theme !== "light" && toggleTheme()}>{theme === "light" ? "Selected" : "Use light"}</button></div>
        <div className="theme-choice-row"><div className="theme-choice"><div className="theme-choice-preview dark-preview"><Moon size={20} /></div><div><strong>Dark mode</strong><span>Low-light workspace</span></div></div>
          <button className={`theme-choice-button ${theme === "dark" ? "selected" : ""}`} onClick={() => theme !== "dark" && toggleTheme()}>{theme === "dark" ? "Selected" : "Use dark"}</button></div>
      </section>
      <section className="panel settings-panel connection-panel"><div className="settings-section-title"><div className="settings-icon"><Database size={18} /></div><div><h3>Database connection</h3><p>Live status of your existing backend API.</p></div></div>
        <div className={`connection-status ${status}`}><div className="connection-status-icon">{status === "connected" ? <CheckCircle2 size={19} /> : status === "offline" ? <CircleAlert size={19} /> : <RefreshCw className="spin" size={18} />}</div>
          <div><strong>{status === "connected" ? "API connected" : status === "offline" ? "Unable to connect" : "Checking connection..."}</strong>
            <span>{status === "connected" ? "Your backend responded to GET /products." : status === "offline" ? "Check that your backend is running on the configured URL." : "Contacting your Express server."}</span></div></div>
        <div className="settings-readonly"><span>API base URL</span><strong className="mono-text">{import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"}</strong></div>
        <div className="settings-readonly"><span>Health check</span><strong>GET /products</strong></div>
        <button className="btn btn-ghost settings-refresh" onClick={check} disabled={checking}><RefreshCw size={15} className={checking ? "spin" : ""} /> Test connection</button>
      </section>
      <section className="panel settings-panel"><div className="settings-section-title"><div className="settings-icon"><Globe size={18} /></div><div><h3>About this workspace</h3><p>Application and integration details.</p></div></div>
        <div className="settings-readonly"><span>Application</span><strong>Northstar Product Studio</strong></div>
        <div className="settings-readonly"><span>Frontend</span><strong>React + Vite</strong></div>
        <div className="settings-readonly"><span>Data source</span><strong>Existing Express + MongoDB API</strong></div>
      </section>
    </div>
    <p className="settings-note">Your backend and database schema are not modified by this frontend.</p>
  </div>;
}
