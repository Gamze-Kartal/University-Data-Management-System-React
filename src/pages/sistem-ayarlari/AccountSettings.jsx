import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { accountToastMessages } from '../../data/systemSettingsData';
import { useAuth } from '../../hooks/useAuth';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './SystemSettings.css';

const INITIAL_PASSWORD_FORM = {
  oldPass: '',
  newPass: '',
  confirmPass: '',
};

const INITIAL_ERRORS = {
  oldPass: '',
  newPass: '',
  confirmPass: '',
};

function AccountSettings() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [passwordForm, setPasswordForm] = useState(INITIAL_PASSWORD_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ visible: true, message, type });
  }, []);

  useEffect(() => {
    if (!toast.visible) return undefined;

    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast.visible, toast.message]);

  const handlePasswordChange = (field) => (event) => {
    const { value } = event.target;
    setPasswordForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validatePasswordForm = () => {
    const nextErrors = { ...INITIAL_ERRORS };
    let ok = true;

    if (!passwordForm.oldPass) {
      nextErrors.oldPass = 'Eski şifrenizi girin.';
      ok = false;
    }

    if (!passwordForm.newPass || passwordForm.newPass.length < 6) {
      nextErrors.newPass = 'En az 6 karakterli yeni şifre girin.';
      ok = false;
    }

    if (!passwordForm.confirmPass || passwordForm.confirmPass !== passwordForm.newPass) {
      nextErrors.confirmPass = 'Şifreler eşleşmiyor.';
      ok = false;
    }

    setErrors(nextErrors);
    return ok;
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();

    if (!validatePasswordForm()) return;

    showToast(accountToastMessages.passwordChanged);
    setPasswordForm(INITIAL_PASSWORD_FORM);
    setErrors(INITIAL_ERRORS);
  };

  const handleLogout = () => {
    if (!window.confirm(accountToastMessages.logoutConfirm)) return;

    logout();
    navigate('/login');
  };

  return (
    <div className="system-settings-page">
      <div className="settings-content">
        <div className="panel-header">
          <h3>Hesap Ayarları</h3>
          <p>
            Kişisel şifrenizi, güvenlik doğrulamasını ve oturum işlemlerini yönetin.
          </p>
        </div>

        <div className="form-group align-start">
          <label className="form-control-label">Şifre Değiştir</label>
          <div>
            <p className="form-hint">
              Hesabınızın güvenliği için güçlü bir şifre belirleyin.
            </p>
            <form className="password-form" noValidate onSubmit={handlePasswordSubmit}>
              <div className={`field-group${errors.oldPass ? ' is-invalid' : ''}`}>
                <label className="form-control-label" htmlFor="oldPass">
                  Eski Şifre <span className="text-danger">*</span>
                </label>
                <input
                  type="password"
                  className={`form-control${errors.oldPass ? ' is-invalid' : ''}`}
                  id="oldPass"
                  value={passwordForm.oldPass}
                  onChange={handlePasswordChange('oldPass')}
                  autoComplete="current-password"
                  required
                />
                <div className="invalid-feedback">{errors.oldPass}</div>
              </div>

              <div className={`field-group${errors.newPass ? ' is-invalid' : ''}`}>
                <label className="form-control-label" htmlFor="newPass">
                  Yeni Şifre <span className="text-danger">*</span>
                </label>
                <input
                  type="password"
                  className={`form-control${errors.newPass ? ' is-invalid' : ''}`}
                  id="newPass"
                  value={passwordForm.newPass}
                  onChange={handlePasswordChange('newPass')}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
                <div className="invalid-feedback">{errors.newPass}</div>
              </div>

              <div className={`field-group${errors.confirmPass ? ' is-invalid' : ''}`}>
                <label className="form-control-label" htmlFor="confirmPass">
                  Yeni Şifre Tekrar <span className="text-danger">*</span>
                </label>
                <input
                  type="password"
                  className={`form-control${errors.confirmPass ? ' is-invalid' : ''}`}
                  id="confirmPass"
                  value={passwordForm.confirmPass}
                  onChange={handlePasswordChange('confirmPass')}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
                <div className="invalid-feedback">{errors.confirmPass}</div>
              </div>

              <button type="submit" className="btn btn-secondary">
                Şifreyi Güncelle
              </button>
            </form>
          </div>
        </div>

        <div className="form-group section-divider">
          <label className="form-label">
            İki Adımlı Doğrulama
            <span>Girişlerde ek güvenlik kodu talep eder.</span>
          </label>
          <label className="switch">
            <input
              type="checkbox"
              checked={twoFactorEnabled}
              onChange={(event) => setTwoFactorEnabled(event.target.checked)}
            />
            <span className="slider" />
          </label>
        </div>

        <div className="form-group section-divider">
          <label className="form-label">
            Oturumu Sonlandır
            <span>Bu cihazdaki aktif oturumunuzu güvenli bir şekilde kapatın.</span>
          </label>
          <button type="button" className="btn btn-danger" onClick={handleLogout}>
            <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
            Oturumu Kapat
          </button>
        </div>
      </div>

      <div className="toast-container">
        <div
          className={`toast${toast.visible ? ' show' : ''}${toast.type === 'info' ? ' toast--info' : ''}`}
          role="status"
          aria-live="polite"
        >
          <i
            className={
              toast.type === 'info'
                ? 'fa-solid fa-circle-info'
                : 'fa-solid fa-circle-check'
            }
            aria-hidden="true"
          />
          <span>{toast.message}</span>
        </div>
      </div>
    </div>
  );
}

export default AccountSettings;
