import { createPortal } from 'react-dom';
import { useModalBodyLock } from '../../hooks/useModalBodyLock';
import { useEffect, useState } from 'react';
import { academicApi } from '../../config/academicApi';

function AcademicStaffProfileModal({ person, onClose }) {
  const open = Boolean(person);
  useModalBodyLock(open);
  const [staffDetail, setStaffDetail] = useState(null);
  const [loading, setLoading] = useState(false);

 useEffect(() => {
    // Hem academicStaffId hem de id alanını kontrol ediyoruz
    const personId = person?.academicStaffId || person?.id; 

    if (!open || !personId) {
      setStaffDetail(null);
      return;
    }

    const fetchDetail = async () => {
      setLoading(true);
      try {
        const data = await academicApi.getStaffDetail(personId);
        setStaffDetail(data);
      } catch (error) {
        console.error("Detay çekilemedi:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [open, person]);
  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !person) return null;

  return createPortal(
    <div
      className="modal-overlay active academic-staff"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="profile-modal modal-content"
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
            src={staffDetail?.profilePhoto || person?.profilePhoto || "https://via.placeholder.com/150"}
            alt={staffDetail?.fullName || person?.fullName}
            className="modal-profile-avatar"
          />
          <div className="modal-profile-info">
            <h2 id="mName">{staffDetail?.fullName || person?.fullName}</h2>
            <p>
              {staffDetail?.title || person?.academicTitle} - {staffDetail?.departmentName || person?.departmentName}
            </p>
            <span
              className="title-badge badge-prof"
              style={{ display: 'inline-block', marginTop: 6 }}
            >
              {staffDetail?.employmentStatus || 'Akademik Kadro'}
            </span>
          </div>
        </div>

        <div className="modal-details-grid">
          <div className="detail-box">
            <label>Sicil No</label>
            <span>{staffDetail?.registrationNumber || '-'}</span>
          </div>
          <div className="detail-box">
            <label>E-Posta</label>
            <span>{staffDetail?.email || person?.email || '-'}</span>
          </div>
          <div className="detail-box">
            <label>Telefon</label>
            <span>{staffDetail?.phone || '-'}</span>
          </div>
          <div className="detail-box">
            <label>Hizmet Süresi / Yaş</label>
            <span>
              {staffDetail?.serviceDuration || person?.serviceDuration || '-'} 
              {staffDetail?.age ? ` / ${staffDetail.age} Yaş` : ''}
            </span>
          </div>
          <div className="detail-box">
            <label>Kadro Statüsü</label>
            <span>{staffDetail?.employmentStatus || '-'}</span>
          </div>
          <div className="detail-box">
            <label>Akademik Yayın Sayısı</label>
            <span>{staffDetail?.academicPublicationCount || '0'}</span>
          </div>
        </div>

        <h3 className="modal-section-title">
          <i className="fa-solid fa-graduation-cap" /> Akademik Özgeçmiş &amp;
          Araştırma Alanı
        </h3>
        <div className="modal-bio">
          <p>{staffDetail?.biography || 'Biyografi bilgisi bulunmuyor.'}</p>
          {staffDetail?.researchAreas && staffDetail.researchAreas.length > 0 && (
            <div style={{ marginTop: '12px' }}>
              <strong>Araştırma Alanları: </strong>
              {staffDetail.researchAreas.map((area, idx) => (
                <span key={idx} style={{ marginRight: '6px', fontSize: '0.9rem' }}>
                   {area.researchArea}
                </span>
              ))}
            </div>
          )}
        </div>

        <h3 className="modal-section-title">
          <i className="fa-solid fa-medal" /> Ödüller &amp; Teşvikler
        </h3>
        <div className="modal-bio">
          {!staffDetail?.awards || staffDetail.awards.length === 0 ? (
            'Kayıtlı başarı/ödül bilgisi bulunmuyor.'
          ) : (
            staffDetail.awards.map((item, idx) => (
              <div key={idx} style={{ marginBottom: '6px' }}>
                <i className="fa-solid fa-trophy" style={{ color: '#f59e0b', marginRight: '8px' }} /> 
                <strong>{item.yearReceived}:</strong> {item.awardName}
              </div>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default AcademicStaffProfileModal;
