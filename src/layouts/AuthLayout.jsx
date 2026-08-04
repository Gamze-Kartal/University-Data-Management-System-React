import { Outlet } from 'react-router-dom';

/**
 * Kimlik doğrulama (login) sayfaları için layout.
 */
function AuthLayout() {
  return (
    <div className="auth-layout">
      <main className="auth-layout__content">
        <Outlet />
      </main>
    </div>
  );
}

export default AuthLayout;
