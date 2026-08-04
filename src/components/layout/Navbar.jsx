import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LOGIN_PATH } from '../../routes/routeConfig';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Navbar.css';

const BRAND_ORG = 'Boğaziçi Üniversitesi';
const BRAND_SYSTEM = 'Veri Yönetim Sistemi';

const ROLE_LABELS = {
  rector: 'Rektör',
  general_secretary: 'Genel Sekreter',
  deputy_general_secretary: 'Genel Sekreter Yardımcısı',
  department_head: 'Bölüm Başkanı',
  administrative_staff: 'İdari Personel',
  academic_staff: 'Akademik Personel',
  system_admin: 'Sistem Yöneticisi',
};

function getInitials(value = '') {
  const parts = String(value)
    .trim()
    .split(/[.\s_-]+/)
    .filter(Boolean);

  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

function formatDisplayName(value = '') {
  return String(value)
    .split(/[.\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

function getRoleLabel(role) {
  return ROLE_LABELS[role] ?? role ?? 'Kullanıcı';
}

function Navbar({ onMenuToggle }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const rawName = user?.username || user?.name || '';
  const displayName = user?.name || formatDisplayName(rawName) || 'Misafir';
  const roleLabel = getRoleLabel(user?.role);
  const initials = getInitials(rawName || displayName);

  const handleLogout = () => {
    logout();
    navigate(LOGIN_PATH, { replace: true });
  };

  return (
    <header className="topbar layout-navbar" role="banner">
      <button
        type="button"
        className="layout-navbar__menu-btn"
        onClick={onMenuToggle}
        aria-label="Menüyü aç veya kapat"
      >
        <span className="layout-navbar__menu-icon" aria-hidden="true" />
      </button>

      <div className="topbar-brand">
        <span className="topbar-brand-org">{BRAND_ORG}</span>
        <span className="topbar-brand-sep" aria-hidden="true">
          ·
        </span>
        <span className="topbar-brand-system">{BRAND_SYSTEM}</span>
      </div>

      <div className="topbar-right">
        <div className="user">
          <div className="avatar" aria-hidden="true" title={displayName}>
            {initials}
          </div>
          <div className="user-meta">
            <p className="user-name">{displayName}</p>
            <p className="user-role">{roleLabel}</p>
          </div>
          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
            title="Çıkış yap"
          >
            Çıkış Yap
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
