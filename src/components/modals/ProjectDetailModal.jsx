import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  formatMoney,
  spentBudget,
  statusClass,
} from '../../data/projectsData';

function ProjectDetailModal({ project, onClose }) {
  const open = Boolean(project);

  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !project) return null;

  return createPortal(
    <div
      className="fac-detail-modal project-detail-modal active modal-overlay"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="fac-modal-content modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="projectModalTitle"
      >
        <div className="fac-modal-header">
          <div>
            <h3 id="projectModalTitle">{project.name}</h3>
            <p>
              {project.id} · {project.unit}
            </p>
          </div>
          <button
            type="button"
            className="fac-modal-close"
            aria-label="Kapat"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="fac-modal-body">
          <div className="fac-modal-info">
            <div className="detail-box">
              <span className="label">Proje No</span>
              <span className="value">{project.id}</span>
            </div>
            <div className="detail-box">
              <span className="label">Proje Adı</span>
              <span className="value">{project.name}</span>
            </div>
            <div className="detail-box">
              <span className="label">Yürütücü Ad Soyad</span>
              <span className="value">{project.manager}</span>
            </div>
            <div className="detail-box">
              <span className="label">Proje Türü</span>
              <span className="value">{project.type}</span>
            </div>
            <div className="detail-box">
              <span className="label">Birim Adı</span>
              <span className="value">{project.unit}</span>
            </div>
            <div className="detail-box">
              <span className="label">Başlangıç Tarihi</span>
              <span className="value">{project.startDate}</span>
            </div>
            <div className="detail-box">
              <span className="label">Bitiş Tarihi</span>
              <span className="value">{project.endDate}</span>
            </div>
            <div className="detail-box">
              <span className="label">Toplam Bütçe</span>
              <span className="value">{formatMoney(project.totalBudget)}</span>
            </div>
            <div className="detail-box">
              <span className="label">Kalan Bütçe</span>
              <span className="value">
                {formatMoney(project.remainingBudget)}
              </span>
            </div>
            <div className="detail-box">
              <span className="label">Harcanan Bütçe</span>
              <span className="value">{formatMoney(spentBudget(project))}</span>
            </div>
            <div className="detail-box">
              <span className="label">İlerleme</span>
              <span className="value">%{project.progress}</span>
            </div>
            <div className="detail-box">
              <span className="label">Durum</span>
              <span className="value">
                <span className={`badge-status ${statusClass(project.status)}`}>
                  {project.status}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default ProjectDetailModal;
