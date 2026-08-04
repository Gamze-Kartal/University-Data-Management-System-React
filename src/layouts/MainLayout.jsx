import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Breadcrumb from '../components/layout/Breadcrumb';
import PageHeader from '../components/layout/PageHeader';
import QuickMenu from '../components/layout/QuickMenu';
import './MainLayout.css';

/**
 * Ortak yönetim paneli layout'u — kaynak portal yapısına birebir.
 */
function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen((open) => !open);

  return (
    <div className="portal main-layout">
      <div
        className={`main-layout__overlay${isSidebarOpen ? ' main-layout__overlay--visible' : ''}`}
        onClick={closeSidebar}
        aria-hidden={!isSidebarOpen}
      />

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className="main">
        <Navbar onMenuToggle={toggleSidebar} />

        <div className="page-heading">
          <div className="page-heading-text">
            <Breadcrumb />
            <PageHeader />
          </div>
          <QuickMenu />
        </div>

        <main className="content main-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
