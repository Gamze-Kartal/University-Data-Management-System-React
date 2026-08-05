import { createContext, useCallback, useMemo, useState } from 'react';
import { findMockUser } from '../data/mockUsers';
import { getPermissionsByRole, ROLES } from '../config/roleConfig';

// Context nesnesi useAuth tarafından tüketilir
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'udms_auth_session';

/** Eski oturumlarda kalan permission string'leri — yeniden adlandırma sonrası menü kaybolmasını önler */
const LEGACY_PERMISSION_MAP = {
  'scholarship.view': 'sustainability.scholarships.view',
  'donation.view': 'sustainability.donations.view',
  'event.view': 'sustainability.events.view',
};

function normalizePermissions(permissions) {
  return [
    ...new Set(
      (permissions ?? []).map(
        (permission) => LEGACY_PERMISSION_MAP[permission] ?? permission,
      ),
    ),
  ];
}

function toSessionUser(mockUser) {
  const permissions =
    mockUser.permissions ?? getPermissionsByRole(mockUser.role);

  return {
    id: mockUser.id,
    name: mockUser.name,
    username: mockUser.username,
    role: mockUser.role,
    permissions: normalizePermissions(permissions),
  };
}

/**
 * Sistem yöneticisi izinlerini canlı rol eşlemesi ile senkronlar.
 * Diğer rollerde yalnızca legacy string dönüşümü uygulanır.
 */
function hydrateSessionUser(sessionUser) {
  if (!sessionUser) return null;

  if (sessionUser.role === ROLES.SYSTEM_ADMIN) {
    return {
      ...sessionUser,
      permissions: getPermissionsByRole(ROLES.SYSTEM_ADMIN),
    };
  }

  return {
    ...sessionUser,
    permissions: normalizePermissions(sessionUser.permissions),
  };
}

function readStoredSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed?.id || !parsed?.username || !Array.isArray(parsed?.permissions)) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }

    const hydrated = hydrateSessionUser(parsed);
    if (
      hydrated &&
      JSON.stringify(hydrated.permissions) !==
        JSON.stringify(parsed.permissions)
    ) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(hydrated));
    }

    return hydrated;
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

function writeStoredSession(sessionUser) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionUser));
}

function clearStoredSession() {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredSession());

  const permissions = useMemo(() => user?.permissions ?? [], [user]);
  const isAuthenticated = Boolean(user);

  const login = useCallback((username, password) => {
    const mockUser = findMockUser(username, password);

    if (!mockUser) {
      return { success: false, message: 'Geçersiz kullanıcı adı veya şifre.' };
    }

    const sessionUser = toSessionUser(mockUser);
    writeStoredSession(sessionUser);
    setUser(sessionUser);

    return { success: true, user: sessionUser };
  }, []);

  const logout = useCallback(() => {
    clearStoredSession();
    setUser(null);
  }, []);

  const hasPermission = useCallback(
    (permission) => permissions.includes(permission),
    [permissions],
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      permissions,
      login,
      logout,
      hasPermission,
    }),
    [user, isAuthenticated, permissions, login, logout, hasPermission],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
