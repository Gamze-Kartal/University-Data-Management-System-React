import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { fmt, rowTotal } from '../../data/academicPublicationsData';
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

        <div className="pub-table-wrap table-wrapper" style={{ marginTop: 24, maxHeight: 400 }}>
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
              {faculty.depts.map((d) => (
                <tr key={d.name}>
                  <td>{d.name}</td>
                  <td>{fmt(d.makale)}</td>
                  <td>{fmt(d.kitap)}</td>
                  <td>{fmt(d.bildiri)}</td>
                  <td>{fmt(d.proje)}</td>
                  <td>{fmt(d.arastirma)}</td>
                  <td className="total">{fmt(rowTotal(d))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default FacultyPublicationModal;
