import { NavLink, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const links = [
  ['Dashboard', '/dashboard'],
  ['My Applications', '/applications'],
  ['Interviews', '/interviews'],
  ['Analytics', '/analytics'],
  ['Profile', '/profile'],
];

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/dashboard" className="brand">ApplyTrack</NavLink>
        <nav className="side-nav">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path}>{label}</NavLink>
          ))}
        </nav>
        <button className="logout-button" onClick={logout}>Log out</button>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <span>Welcome, {user?.name}</span>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
