import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { fmt, pct } from '../../data/facultiesDepartmentsData';

function FacultyDetailModal({ faculty, onClose }) {
  const open = Boolean(faculty);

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

  if (!open || !faculty) return null;

  return createPortal(
    <div
      className="fac-detail-modal active modal-overlay"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="fac-modal-content modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="facModalTitle"
      >
        <div className="fac-modal-header">
          <div>
            <h3 id="facModalTitle">{faculty.name}</h3>
            <p>
              {faculty.deptCount} bölüm · {fmt(faculty.students)} öğrenci ·{' '}
              {fmt(faculty.academics)} akademisyen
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
              <span className="label">Dekan</span>
              <span className="value">{faculty.dean}</span>
            </div>
            <div className="detail-box">
              <span className="label">Bölüm Sayısı</span>
              <span className="value">{faculty.deptCount}</span>
            </div>
            <div className="detail-box">
              <span className="label">Akademisyen</span>
              <span className="value">{fmt(faculty.academics)}</span>
            </div>
            <div className="detail-box">
              <span className="label">Öğrenci</span>
              <span className="value">{fmt(faculty.students)}</span>
            </div>
            <div className="detail-box">
              <span className="label">Mezun (2025)</span>
              <span className="value">{fmt(faculty.graduates)}</span>
            </div>
            <div className="detail-box">
              <span className="label">Doluluk Oranı</span>
              <span className="value">{pct(faculty.occupancy)}</span>
            </div>
            <div className="detail-box">
              <span className="label">Başarı Oranı</span>
              <span className="value">{pct(faculty.successRate)}</span>
            </div>
          </div>

          <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>
            Bölüm Detayları
          </h4>
          <div className="table-wrapper table-responsive">
            <table className="fac-modal-table">
              <thead>
                <tr>
                  <th>Bölüm</th>
                  <th>Akademisyen</th>
                  <th>Öğrenci</th>
                  <th>Mezun</th>
                  <th>GANO</th>
                  <th>Doluluk</th>
                  <th>Ders</th>
                </tr>
              </thead>
              <tbody>
                {faculty.departments.map((d) => (
                  <tr key={d.name}>
                    <td>{d.name}</td>
                    <td>{d.academics}</td>
                    <td>{fmt(d.students)}</td>
                    <td>{fmt(d.graduates)}</td>
                    <td>{d.gpa.toFixed(2)}</td>
                    <td>{pct(d.occupancy)}</td>
                    <td>{d.courses}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default FacultyDetailModal;
