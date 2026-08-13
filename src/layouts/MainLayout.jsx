import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import SimpleHeader from '../components/headers/SimpleHeader';
import { PageHeaderActionsProvider } from '../context/PageHeaderActionsContext';
import './MainLayout.css';

/**
 * Ortak yönetim paneli layout'u — UI_RULES Soft UI kabuğu.
 */
function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen((open) => !open);

  return (
    <PageHeaderActionsProvider>
      <div className="portal main-layout app-layout">
        <div
          className={`main-layout__overlay${isSidebarOpen ? ' main-layout__overlay--visible' : ''}`}
          onClick={closeSidebar}
          aria-hidden={!isSidebarOpen}
        />

        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

        <div className="main main-content">
          <Navbar onMenuToggle={toggleSidebar} />

          <SimpleHeader />

          <main className="content page-content main-layout__content page-shell mt--6">
            <Outlet />
          </main>
        </div>
      </div>
    </PageHeaderActionsProvider>
  );
}

export default MainLayout;
