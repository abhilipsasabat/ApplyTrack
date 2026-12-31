import { Link, NavLink, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const links = [
  ['Dashboard', '/dashboard', '⌂'],
  ['My Applications', '/applications', '▦'],
  ['Interviews', '/interviews', '◷'],
  ['Analytics', '/analytics', '↗'],
  ['Profile', '/profile', '○'],
];

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/dashboard" className="brand"><span className="brand-mark">A</span><span>ApplyTrack</span></NavLink>
        <div className="sidebar-profile">
          <span className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</span>
          <div><strong>{user?.name}</strong><small>Job seeker</small></div>
        </div>
        <nav className="side-nav">
          {links.map(([label, path, icon]) => (
            <NavLink key={path} to={path}><span className="nav-icon">{icon}</span>{label}</NavLink>
          ))}
        </nav>
        <button className="logout-button" onClick={logout}>Log out</button>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-actions"><span className="topbar-status"><i /> All changes saved</span><Link className="topbar-add" to="/applications/new">+ Add application</Link></div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
