import { useEffect } from 'react';
import { fmt, pct } from '../../data/facultiesDepartmentsData';

function FacultyDetailModal({ faculty, onClose }) {
  useEffect(() => {
    if (!faculty) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [faculty, onClose]);

  const open = Boolean(faculty);

  return (
    <div
      className={`fac-detail-modal${open ? ' active' : ''}`}
      aria-hidden={open ? 'false' : 'true'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {faculty ? (
        <div
          className="fac-modal-content"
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
            <div className="table-responsive">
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
      ) : null}
    </div>
  );
}

export default FacultyDetailModal;
