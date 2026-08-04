import { createContext, useCallback, useMemo, useState } from 'react';
import { findMockUser } from '../data/mockUsers';
import { getPermissionsByRole } from '../config/roleConfig';

// Context nesnesi useAuth tarafından tüketilir
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'udms_auth_session';

function toSessionUser(mockUser) {
  const permissions =
    mockUser.permissions ?? getPermissionsByRole(mockUser.role);

  return {
    id: mockUser.id,
    name: mockUser.name,
    username: mockUser.username,
    role: mockUser.role,
    permissions,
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

    return parsed;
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
    [permissions]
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
    [user, isAuthenticated, permissions, login, logout, hasPermission]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}
