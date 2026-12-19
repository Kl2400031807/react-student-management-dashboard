import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { getPageTitle } from '../utils/studentHelpers';

function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  // Update the browser tab title and scroll to the top on every route change
  useEffect(() => {
    document.title = `${getPageTitle(pathname)} | AcademicFlow`;
    window.scrollTo(0, 0);
  }, [pathname]);

  const handleOpenSidebar = () => setIsSidebarOpen(true);
  const handleCloseSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="app-shell">
      <Sidebar isOpen={isSidebarOpen} onClose={handleCloseSidebar} />

      <div
        className={`sidebar-backdrop ${isSidebarOpen ? 'is-open' : ''}`}
        onClick={handleCloseSidebar}
        aria-hidden="true"
      />

      <div className="app-main-wrapper">
        <Navbar onMenuClick={handleOpenSidebar} />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
