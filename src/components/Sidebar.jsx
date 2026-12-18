import { NavLink, Link } from 'react-router-dom';
import {
  GraduationCap,
  Home,
  LayoutDashboard,
  Users,
  UserPlus,
  Info,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/navigationData';

const ICON_MAP = {
  home: Home,
  dashboard: LayoutDashboard,
  students: Users,
  addStudent: UserPlus,
  about: Info,
};

function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      className={`sidebar ${isOpen ? 'is-open' : ''}`}
      aria-label="Primary navigation"
    >
      <div className="sidebar-header">
        <Link to="/" className="brand-link" onClick={onClose}>
          <span className="brand-icon" aria-hidden="true">
            <GraduationCap size={19} strokeWidth={2} />
          </span>
          <span className="brand-text">
            <span className="brand-name">AcademicFlow</span>
            <span className="brand-tagline">Student Portal</span>
          </span>
        </Link>

        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={16} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <span className="sidebar-section-label">Menu</span>
        {NAV_ITEMS.map((item) => {
          const IconComponent = ICON_MAP[item.iconName] || Home;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <IconComponent size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-footer-title">AcademicFlow</p>
        <p className="sidebar-footer-meta">Simplifying Student Management</p>
      </div>
    </aside>
  );
}

export default Sidebar;
