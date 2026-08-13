import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { fmt } from '../../data/academicPublicationsData';
import { useModalBodyLock } from '../../hooks/useModalBodyLock';

function FacultyPublicationModal({ faculty, onClose }) {
  const open = Boolean(faculty);
  useModalBodyLock(open);

  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !faculty) return null;

  return createPortal(
    <div
      className="modal-overlay pub-dept-modal active"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="pub-modal modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deptModalTitle"
      >
        <button
          type="button"
          className="pub-modal-close"
          aria-label="Kapat"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <h2 id="deptModalTitle">{faculty.name}</h2>
        <p className="sub">
          Bölüm bazında makale, kitap, bildiri, proje, araştırma ve toplam
        </p>

        <div
          className="pub-table-wrap table-wrapper"
          style={{ marginTop: 24, maxHeight: 400 }}
        >
          <table className="pub-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Bölüm Adı</th>
                <th>Makale</th>
                <th>Kitap</th>
                <th>Bildiri</th>
                <th>Proje</th>
                <th>Araştırma</th>
                <th>Toplam</th>
              </tr>
            </thead>

            <tbody>
              {(faculty.depts ?? []).length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 24 }}>
                    Bölüm kaydı bulunamadı.
                  </td>
                </tr>
              ) : (
                faculty.depts.map((department) => (
                  <tr key={department.name}>
                    <td>{department.name}</td>
                    <td>{fmt(department.makale)}</td>
                    <td>{fmt(department.kitap)}</td>
                    <td>{fmt(department.bildiri)}</td>
                    <td>{fmt(department.proje)}</td>
                    <td>{fmt(department.arastirma)}</td>
                    <td className="total">{fmt(department.total)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default FacultyPublicationModal;