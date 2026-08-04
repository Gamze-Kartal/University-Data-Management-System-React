import { useEffect } from 'react';

function AcademicStaffProfileModal({ person, onClose }) {
  useEffect(() => {
    if (!person) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [person, onClose]);

  const open = Boolean(person);

  return (
    <div
      className={`modal-overlay${open ? ' active' : ''}`}
      aria-hidden={open ? 'false' : 'true'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {person ? (
        <div
          className="profile-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mName"
        >
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Kapat"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" />
          </button>

          <div className="modal-profile-header">
            <img
              src={person.avatar}
              alt={person.name}
              className="modal-profile-avatar"
            />
            <div className="modal-profile-info">
              <h2 id="mName">{person.name}</h2>
              <p>
                {person.title} - {person.dept}
              </p>
              <span
                className="title-badge badge-prof"
                style={{ display: 'inline-block', marginTop: 6 }}
              >
                Akademik Kadro
              </span>
            </div>
          </div>

          <div className="modal-details-grid">
            <div className="detail-box">
              <label>Sicil No</label>
              <span>{person.sicil}</span>
            </div>
            <div className="detail-box">
              <label>E-Posta</label>
              <span>{person.email}</span>
            </div>
            <div className="detail-box">
              <label>Telefon</label>
              <span>{person.phone}</span>
            </div>
            <div className="detail-box">
              <label>Hizmet Süresi / Yaş</label>
              <span>{person.serviceAge}</span>
            </div>
            <div className="detail-box">
              <label>Kadro Statüsü</label>
              <span>{person.kadro}</span>
            </div>
            <div className="detail-box">
              <label>Akademik Yayın Sayısı</label>
              <span>{person.pub}</span>
            </div>
          </div>

          <h3 className="modal-section-title">
            <i className="fa-solid fa-graduation-cap" /> Akademik Özgeçmiş &amp;
            Araştırma Alanı
          </h3>
          <div className="modal-bio">{person.bio}</div>

          <h3 className="modal-section-title">
            <i className="fa-solid fa-medal" /> Ödüller &amp; Teşvikler
          </h3>
          <div className="modal-bio">
            {!person.awards || person.awards.length === 0 ? (
              'Kayıtlı başarı/ödül bilgisi bulunmuyor.'
            ) : (
              person.awards.map((item) => (
                <div key={`${item.icon}-${item.text}`}>
                  <i className={item.icon} aria-hidden="true" /> {item.text}
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default AcademicStaffProfileModal;
