import { Navigate, Outlet } from 'react-router-dom';
import { LOGIN_PATH } from './routeConfig';

// Geçici mock kontrol — gerçek auth (AuthContext) sonraki aşamada eklenecek
const MOCK_IS_AUTHENTICATED = true;

function ProtectedRoute({ isAuthenticated = MOCK_IS_AUTHENTICATED, children }) {
  if (!isAuthenticated) {
    return <Navigate to={LOGIN_PATH} replace />;
  }

  return children ? children : <Outlet />;
}

export default ProtectedRoute;
