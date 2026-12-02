import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Bell, BookOpen, ChevronDown, GraduationCap, LayoutDashboard, Menu, Search, Users, X } from 'lucide-react';
import { isDemoMode } from '../api/students.js';
import { useStudents } from '../context/StudentContext.jsx';

const navigation = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Students', to: '/students', icon: Users },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { students } = useStudents();
  const pageTitle = location.pathname.startsWith('/students')
    ? location.pathname.endsWith('/new') ? 'Add student' : location.pathname.includes('/edit') ? 'Edit student' : location.pathname.split('/').length > 2 ? 'Student profile' : 'Students'
    : 'Dashboard';

  return (
    <div className="app-shell">
      {menuOpen && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={22} strokeWidth={2.2} /></div>
          <span>campusly<span className="brand-period">.</span></span>
          <button className="icon-button sidebar-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X size={19} /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-icon"><BookOpen size={17} /></div>
          <div className="workspace-copy"><strong>Northstar College</strong><span>Administration</span></div>
          <ChevronDown size={16} className="muted-icon" />
        </div>
        <span className="nav-caption">WORKSPACE</span>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`} onClick={() => setMenuOpen(false)}>
              <Icon size={19} strokeWidth={1.9} /><span>{label}</span>
              {label === 'Students' && <span className="nav-count">{students.length}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon">?</div><strong>Need a hand?</strong><p>Visit our help center for tips and guides.</p><a href="mailto:support@campusly.example">Get support <span>↗</span></a></div>
          <div className="profile-menu">
            <div className="avatar avatar-indigo">AM</div>
            <div className="profile-name"><strong>Alex Morgan</strong><span>Administrator</span></div>
            <ChevronDown size={16} className="muted-icon" />
          </div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{pageTitle}</strong></div>
          <div className="topbar-actions">
            <span className={`mode-pill ${isDemoMode ? 'mode-demo' : 'mode-live'}`}><span />{isDemoMode ? 'Demo data' : 'Live data'}</span>
            <button className="icon-button top-search" aria-label="Search"><Search size={19} /></button>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
            <div className="avatar avatar-indigo top-avatar">AM</div>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  );
}
