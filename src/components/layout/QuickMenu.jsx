import { useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { getQuickMenuForPath } from '../../config/quickMenuConfig';
import { useAuth } from '../../hooks/useAuth';
import './QuickMenu.css';

/**
 * Modül alt sayfa hızlı menüsü.
 * Kaynak: access-control MENU_CONFIG children + page-heading-actions yuvası.
 * Yetkisiz bağlantılar DOM'a eklenmez.
 */
function QuickMenu() {
  const { pathname } = useLocation();
  const { hasPermission } = useAuth();

  const menu = useMemo(() => getQuickMenuForPath(pathname), [pathname]);

  const visibleItems = useMemo(() => {
    if (!menu?.items?.length) return [];
    return menu.items.filter(
      (item) => !item.permission || hasPermission(item.permission),
    );
  }, [menu, hasPermission]);

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <nav
      className="page-heading-actions quick-menu"
      aria-label={`${menu.label} hızlı menü`}
    >
      <div className="quick-menu__scroll">
        {visibleItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end
            className={({ isActive }) =>
              `quick-menu__link${isActive ? ' is-active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default QuickMenu;
