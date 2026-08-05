import { useCallback, useEffect, useState } from 'react';
import {
  UNIVERSITY_STORAGE_KEY,
  defaultUniversityInfo,
} from '../../data/universityData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './SystemSettings.css';

const SAVE_TOAST = 'Üniversite bilgileri kaydedildi (demo).';

function readStoredUniversityInfo() {
  try {
    const raw = localStorage.getItem(UNIVERSITY_STORAGE_KEY);
    if (!raw) return defaultUniversityInfo;

    const parsed = JSON.parse(raw);
    return {
      resmiAd: parsed.resmiAd ?? defaultUniversityInfo.resmiAd,
      telefon: parsed.telefon ?? defaultUniversityInfo.telefon,
      email: parsed.email ?? defaultUniversityInfo.email,
      adres: parsed.adres ?? defaultUniversityInfo.adres,
    };
  } catch {
    return defaultUniversityInfo;
  }
}

function UniversityInformation() {
  const [form, setForm] = useState(readStoredUniversityInfo);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
  }, []);

  useEffect(() => {
    if (!toast.visible) return undefined;

    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast.visible, toast.message]);

  const handleChange = (field) => (event) => {
    const { value } = event.target;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    localStorage.setItem(UNIVERSITY_STORAGE_KEY, JSON.stringify(form));
    showToast(SAVE_TOAST);
  };

  return (
    <div className="system-settings-page">
      <div className="settings-content">
        <div className="panel-header">
          <h3>Üniversite Bilgileri</h3>
          <p>
            Kurumunuzun resmi adı, iletişim kanalları ve adres verilerini güncelleyin.
          </p>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="resmiAd">
            Üniversite Resmi Adı
          </label>
          <input
            type="text"
            className="form-control"
            id="resmiAd"
            value={form.resmiAd}
            onChange={handleChange('resmiAd')}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="telefon">
            İletişim Numarası
          </label>
          <input
            type="text"
            className="form-control"
            id="telefon"
            value={form.telefon}
            onChange={handleChange('telefon')}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Resmi E-Posta Adresi
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={form.email}
            onChange={handleChange('email')}
          />
        </div>

        <div className="form-group align-start">
          <label className="form-label" htmlFor="adres">
            Yerleşke Adresi
          </label>
          <textarea
            className="form-control"
            id="adres"
            rows={4}
            value={form.adres}
            onChange={handleChange('adres')}
          />
        </div>

        <div className="save-actions">
          <button type="button" className="btn btn-secondary" onClick={handleSave}>
            Kaydet
          </button>
        </div>
      </div>

      <div className="toast-container">
        <div
          className={`toast${toast.visible ? ' show' : ''}`}
          role="status"
          aria-live="polite"
        >
          <i className="fa-solid fa-circle-check" aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
      </div>
    </div>
  );
}

export default UniversityInformation;
