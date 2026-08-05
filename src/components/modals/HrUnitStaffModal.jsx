import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  administrativePersonnel,
  matchesServiceBucket,
  normalizeTr,
  parseServiceYears,
} from '../../data/humanResourcesData';
import { useModalBodyLock } from '../../hooks/useModalBodyLock';

function personMatchesFilters(person, tokens, gender, service) {
  if (gender && person.gender !== gender) return false;
  if (service && !matchesServiceBucket(parseServiceYears(person.years), service)) {
    return false;
  }
  if (!tokens.length) return true;
  const full = normalizeTr(person.name);
  return tokens.every((t) => full.includes(t));
}

function HrUnitStaffModal({ unit, onClose, onViewProfile }) {
  const [searchDraft, setSearchDraft] = useState('');
  const [genderDraft, setGenderDraft] = useState('');
  const [serviceDraft, setServiceDraft] = useState('');
  const [applied, setApplied] = useState({ search: '', gender: '', service: '' });

  const open = Boolean(unit);
  useModalBodyLock(open);

  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const staff = useMemo(() => {
    if (!unit) return [];

    const query = normalizeTr(applied.search);
    const tokens = query ? query.split(' ').filter(Boolean) : [];

    return administrativePersonnel.filter(
      (p) =>
        p.unitKey === unit &&
        personMatchesFilters(p, tokens, applied.gender, applied.service),
    );
  }, [unit, applied]);

  const handleApply = useCallback(() => {
    setApplied({
      search: searchDraft,
      gender: genderDraft,
      service: serviceDraft,
    });
  }, [searchDraft, genderDraft, serviceDraft]);

  const handleClear = useCallback(() => {
    setSearchDraft('');
    setGenderDraft('');
    setServiceDraft('');
    setApplied({ search: '', gender: '', service: '' });
  }, []);

  const handleSearchKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter') handleApply();
    },
    [handleApply],
  );

  if (!open || !unit) return null;

  return createPortal(
    <div
      className="modal-overlay active hr-module"
      aria-hidden="false"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="profile-modal unit-staff-modal modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="unitStaffTitle"
        style={{ maxWidth: 850 }}
      >
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Kapat"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="unit-staff-head">
          <p className="unit-staff-kicker">Birim personelleri</p>
          <h2 id="unitStaffTitle">{unit}</h2>
          <p className="unit-staff-count">{staff.length} personel</p>
        </div>

        <div
          className="interactive-filter filter-grid"
          style={{
            marginBottom: 24,
            boxShadow: 'none',
            border: '1px solid var(--line, #e9ecef)',
            background: 'transparent',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr)) auto',
          }}
        >
          <div className="filter-field">
            <label htmlFor="modalStaffSearch">Personel adı veya soyadı</label>
            <input
              className="form-select"
              type="search"
              id="modalStaffSearch"
              placeholder="İsim veya soyisim ara"
              autoComplete="off"
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              onKeyDown={handleSearchKeyDown}
            />
          </div>
          <div className="filter-field">
            <label htmlFor="modalGenderFilter">Cinsiyet</label>
            <select
              className="form-select"
              id="modalGenderFilter"
              value={genderDraft}
              onChange={(e) => setGenderDraft(e.target.value)}
            >
              <option value="">Tümü</option>
              <option value="female">Kadın</option>
              <option value="male">Erkek</option>
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="modalServiceFilter">Hizmet Süresi</label>
            <select
              className="form-select"
              id="modalServiceFilter"
              value={serviceDraft}
              onChange={(e) => setServiceDraft(e.target.value)}
            >
              <option value="">Tümü</option>
              <option value="0-5">0–5 yıl</option>
              <option value="6-10">6–10 yıl</option>
              <option value="11-15">11–15 yıl</option>
              <option value="16+">16 yıl ve üzeri</option>
            </select>
          </div>
          <div
            className="filter-actions"
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'flex-end',
              marginTop: 'auto',
            }}
          >
            <button type="button" className="filter-apply-btn" onClick={handleApply}>
              Tamam
            </button>
            <button type="button" className="filter-clear-btn" onClick={handleClear}>
              Temizle
            </button>
          </div>
        </div>

        <div className="unit-staff-list">
          {!staff.length ? (
            <div className="unit-staff-empty">
              Arama kriterlerine uygun idari personel bulunamadı.
            </div>
          ) : (
            staff.map((p) => (
              <article className="unit-staff-item" key={p.id}>
                <img src={p.avatar} alt="" />
                <div>
                  <span className="name">{p.name}</span>
                  <span className="meta">
                    {p.title} ·{' '}
                    <span
                      className={`status-badge ${
                        p.status === 'active' ? 'status-active' : 'status-passive'
                      }`}
                    >
                      {p.statusText}
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-view-profile"
                  onClick={() => onViewProfile(p)}
                >
                  <i className="fa-solid fa-eye" aria-hidden="true" /> Profili Gör
                </button>
              </article>
            ))
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default HrUnitStaffModal;
