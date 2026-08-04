import { useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { menuConfig } from '../../config/menuConfig';
import { useAuth } from '../../hooks/useAuth';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Sidebar.css';

/* Kaynak access-control.js ikonları ile uyumlu */
const MENU_ICONS = {
  dashboard: 'fa-solid fa-border-all',
  students: 'fa-solid fa-user-graduate',
  'human-resources': 'fa-solid fa-users',
  'academic-staff': 'fa-solid fa-chalkboard-user',
  faculties: 'fa-solid fa-building-columns',
  publications: 'fa-solid fa-book',
  projects: 'fa-solid fa-diagram-project',
  scholarship: 'fa-solid fa-graduation-cap',
  donation: 'fa-solid fa-hand-holding-heart',
  event: 'fa-solid fa-calendar-days',
  finance: 'fa-solid fa-coins',
  settings: 'fa-solid fa-gear',
};

function getMenuIconClass(iconKey) {
  return MENU_ICONS[iconKey] ?? 'fa-solid fa-circle';
}

function filterMenuByPermission(items, hasPermission) {
  return items
    .filter((item) => hasPermission(item.permission))
    .map((item) => {
      if (!item.children?.length) {
        return item;
      }

      const children = item.children.filter((child) =>
        hasPermission(child.permission)
      );

      return { ...item, children };
    })
    .filter((item) => {
      if (!item.children) {
        return Boolean(item.path);
      }

      return item.children.length > 0;
    });
}

function isPathActive(pathname, path) {
  if (!path) return false;
  return pathname === path || pathname.startsWith(`${path}/`);
}

function Sidebar({ isOpen, onClose }) {
  const { hasPermission } = useAuth();
  const { pathname } = useLocation();
  const [manualOpen, setManualOpen] = useState({});

  const visibleMenu = useMemo(
    () => filterMenuByPermission(menuConfig, hasPermission),
    [hasPermission]
  );

  const routeOpenMenus = useMemo(() => {
    const nextOpen = {};
    visibleMenu.forEach((item) => {
      if (!item.children?.length) return;
      const childActive = item.children.some((child) =>
        isPathActive(pathname, child.path)
      );
      if (childActive) {
        nextOpen[item.id] = true;
      }
    });
    return nextOpen;
  }, [pathname, visibleMenu]);

  const isMenuExpanded = (menuId) => {
    if (Object.prototype.hasOwnProperty.call(manualOpen, menuId)) {
      return Boolean(manualOpen[menuId]);
    }
    return Boolean(routeOpenMenus[menuId]);
  };

  const toggleMenu = (menuId) => {
    setManualOpen((prev) => ({
      ...prev,
      [menuId]: !isMenuExpanded(menuId),
    }));
  };

  const handleNavClick = () => {
    onClose?.();
  };

  return (
    <aside
      className={`sidebar layout-sidebar${isOpen ? ' layout-sidebar--open' : ''}`}
      aria-label="Yan menü"
    >
      <div className="brand">
        <div className="brand-icon" aria-hidden="true">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
          >
            <path d="M22 10L12 5 2 10l10 5 10-5z" />
            <path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5" />
          </svg>
        </div>
        <div className="brand-text">
          <p className="brand-name">ÜNİ-YÖNETİM</p>
          <p className="brand-sub">İdareci Portalı</p>
        </div>
        <button
          type="button"
          className="layout-sidebar__close"
          onClick={onClose}
          aria-label="Menüyü kapat"
        >
          ×
        </button>
      </div>

      <nav className="menu" aria-label="Ana menü">
        {visibleMenu.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const isExpanded = isMenuExpanded(item.id);
          const groupActive =
            hasChildren &&
            item.children.some((child) => isPathActive(pathname, child.path));

          if (!hasChildren) {
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `menu-item${isActive ? ' is-active' : ''}`
                }
                onClick={handleNavClick}
              >
                <span className="menu-ico" aria-hidden="true">
                  <i className={getMenuIconClass(item.icon)} />
                </span>
                {item.label}
              </NavLink>
            );
          }

          return (
            <div
              key={item.id}
              className={`menu-group${isExpanded ? ' is-open' : ''}`}
            >
              <button
                type="button"
                className={`menu-item menu-parent${groupActive ? ' is-active' : ''}`}
                onClick={() => toggleMenu(item.id)}
                aria-expanded={isExpanded}
                aria-controls={`sidebar-submenu-${item.id}`}
              >
                <span className="menu-ico" aria-hidden="true">
                  <i className={getMenuIconClass(item.icon)} />
                </span>
                <span className="menu-parent-label">{item.label}</span>
                <span className="menu-chevron" aria-hidden="true">
                  <i className="fa-solid fa-chevron-down" />
                </span>
              </button>

              <div
                id={`sidebar-submenu-${item.id}`}
                className="submenu"
                role="group"
              >
                {item.children.map((child) => (
                  <NavLink
                    key={child.id}
                    to={child.path}
                    className={({ isActive }) =>
                      `submenu-item${isActive ? ' is-active' : ''}`
                    }
                    onClick={handleNavClick}
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="term-card">
        <div className="term-ico" aria-hidden="true">
          <i className="fa-solid fa-calendar-days" />
        </div>
        <div>
          <p className="term-label">Aktif Dönem</p>
          <p className="term-value">2025 - 2026 Bahar</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
