import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { getPageTitle } from '../utils/studentHelpers';

function Navbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="navbar-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
        <h2 className="navbar-title">{pageTitle}</h2>
      </div>

      <div className="navbar-right">
        <span className="navbar-tagline">Simplifying Student Management</span>
      </div>
    </header>
  );
}

export default Navbar;
