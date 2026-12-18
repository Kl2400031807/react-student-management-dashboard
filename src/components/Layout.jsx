import { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
