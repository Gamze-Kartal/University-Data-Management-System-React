import { menuConfig } from './menuConfig';

/**
 * Hızlı menü — kaynak access-control.js MENU_CONFIG children /
 * sidebar alt menü bağlantılarının ortak yatay karşılığı.
 * Yeni route veya etiket eklemez; menuConfig ile senkron kalır.
 */

function groupBasePath(group) {
  const paths = (group.children || []).map((c) => c.path).filter(Boolean);
  if (!paths.length) return null;

  const parts = paths[0].split('/').filter(Boolean);
  if (!parts.length) return null;

  return `/${parts[0]}`;
}

function pathMatchesGroup(pathname, group) {
  const children = (group.children || []).filter((c) => c.path);
  if (!children.length) return false;

  if (children.some((c) => pathname === c.path || pathname.startsWith(`${c.path}/`))) {
    return true;
  }

  const base = groupBasePath(group);
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return true;
  }

  if (group.path && (pathname === group.path || pathname.startsWith(`${group.path}/`))) {
    return true;
  }

  return false;
}

/**
 * Aktif pathname için hızlı menü öğelerini döndürür.
 * Grup bulunamazsa veya alt sayfa yoksa null.
 */
export function getQuickMenuForPath(pathname) {
  const group = menuConfig.find(
    (item) => Array.isArray(item.children) && item.children.length > 0
      && pathMatchesGroup(pathname, item),
  );

  if (!group) return null;

  const items = group.children
    .filter((child) => Boolean(child.path))
    .map((child) => ({
      id: child.id,
      label: child.label,
      path: child.path,
      permission: child.permission,
    }));

  if (!items.length) return null;

  return {
    id: group.id,
    label: group.label,
    items,
  };
}
