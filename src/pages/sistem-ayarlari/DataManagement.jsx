import { useCallback, useEffect, useState } from 'react';
import {
  dataManagementToasts,
  defaultLastBackup,
  exportFormats,
} from '../../data/dataManagementData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './SystemSettings.css';

function formatBackupTimestamp(date) {
  return (
    date.toLocaleDateString('tr-TR') +
    ' ' +
    date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
  );
}

function DataManagement() {
  const [lastBackup, setLastBackup] = useState(defaultLastBackup);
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

  const handleBackupNow = () => {
    const now = new Date();
    setLastBackup(formatBackupTimestamp(now));
    showToast(dataManagementToasts.backupSuccess);
  };

  const handleExport = (format) => {
    showToast(dataManagementToasts.export(format), 'info');
  };

  return (
    <div className="system-settings-page">
      <div className="settings-content">
        <div className="panel-header">
          <h3>Veri Yönetimi</h3>
          <p>Sistem yedeklerini takip edin ve verilerinizi dışa aktarma işlemlerini yürütün.</p>
        </div>

        <div className="backup-banner">
          <div className="backup-banner__icon" aria-hidden="true">
            <i className="fa-solid fa-database" />
          </div>
          <div>
            <h4 className="backup-banner__title">Son Veritabanı Yedeklemesi</h4>
            <p className="backup-banner__date">
              Tarih: <strong>{lastBackup}</strong>
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={handleBackupNow}>
            <i className="fa-solid fa-rotate" aria-hidden="true" />
            Şimdi Yedekle
          </button>
        </div>

        <div className="form-group align-start">
          <label className="form-label">
            Veriyi Dışa Aktar
            <span>Öğrenci, personel ve mali verileri toplu formatlarda indirin.</span>
          </label>
          <div className="export-actions">
            {exportFormats.map((format) => (
              <button
                key={format.id}
                type="button"
                className="btn btn-secondary"
                onClick={() => handleExport(format.id)}
              >
                <i
                  className={format.icon}
                  style={{ color: format.iconColor, fontSize: '16px' }}
                  aria-hidden="true"
                />
                {format.label}
              </button>
            ))}
          </div>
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

export default DataManagement;
