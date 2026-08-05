import { Fragment, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { menuConfig } from '../../config/menuConfig';
import { useModalBodyLock } from '../../hooks/useModalBodyLock';

function getEntry(perms, groupId, childId) {
  const group = perms[groupId];
  if (!group) return { access: false, reporting: false };
  if (!childId) return group;
  return group.children?.[childId] ?? { access: false, reporting: false };
}

function PermSwitch({ checked, disabled, onChange }) {
  return (
    <label className={`switch switch-sm${disabled ? ' is-disabled' : ''}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="slider" />
    </label>
  );
}

function cloneDraft(source) {
  return JSON.parse(JSON.stringify(source ?? {}));
}

/** Parent should remount via `key={person.id}` when opening so draft resets without an effect. */
function AuthPermissionModal({ open, person, roleTitle, initialPerms, onClose, onSave }) {
  const [draftPerms, setDraftPerms] = useState(() => cloneDraft(initialPerms));
  const [expandedGroups, setExpandedGroups] = useState(() => new Set());

  useModalBodyLock(open);

  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const updatePerm = useCallback((groupId, childId, permKey, value) => {
    setDraftPerms((prev) => {
      const next = cloneDraft(prev);
      if (!next[groupId]) {
        next[groupId] = { access: false, reporting: false, children: {} };
      }
      const target = childId
        ? (() => {
            if (!next[groupId].children) next[groupId].children = {};
            if (!next[groupId].children[childId]) {
              next[groupId].children[childId] = { access: false, reporting: false };
            }
            return next[groupId].children[childId];
          })()
        : next[groupId];
      target[permKey] = value;
      return next;
    });
  }, []);

  const toggleGroupExpand = useCallback((groupId) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  }, []);

  const handleSave = () => {
    onSave(cloneDraft(draftPerms));
  };

  if (!open || !person) return null;

  return createPortal(
    <div
      className="modal-overlay active"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="settings-modal settings-modal--wide modal-content" role="dialog" aria-modal="true">
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Kapat"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="auth-modal-head">
          <h3 style={{ marginBottom: 6, fontSize: 18, fontWeight: 700 }}>
            <i className="fa-solid fa-user-shield" /> Yetkilendirme
          </h3>
          <p className="auth-modal-sub">
            Ana menü ve alt sayfaların erişim/raporlama yetkilerini ayrı ayrı ayarlayın.
          </p>

          <div className="auth-user-chip">
            <strong>{person.name}</strong>
            <span>{person.email}</span>
            <span className="badge-role">{roleTitle}</span>
          </div>

          <div className="auth-perm-legend">
            <span>
              <i className="fa-solid fa-eye" /> Erişim
            </span>
            <span>
              <i className="fa-solid fa-chart-column" /> Raporlama
            </span>
          </div>
        </div>

        <div className="auth-table-wrap table-wrapper">
          <table className="auth-perm-table">
            <colgroup>
              <col className="col-menu" />
              <col className="col-perm" />
              <col className="col-perm" />
            </colgroup>
            <thead>
              <tr>
                <th>Menü</th>
                <th>Erişim</th>
                <th>Raporlama</th>
              </tr>
            </thead>
            <tbody>
              {menuConfig.map((group) => {
                const groupPerm = getEntry(draftPerms, group.id, null);
                const children = group.children || [];
                const isGroupOpen = expandedGroups.has(group.id);
                const parentAccessOff = !groupPerm.access;

                return (
                  <Fragment key={group.id}>
                    <tr className={`auth-row auth-row--group${isGroupOpen ? ' is-open' : ''}`}>
                      <td className="auth-cell-menu">
                        {children.length ? (
                          <button
                            type="button"
                            className="auth-tree-toggle"
                            aria-expanded={isGroupOpen}
                            aria-label={`${group.label} alt yetkileri`}
                            onClick={() => toggleGroupExpand(group.id)}
                          >
                            <i
                              className={`fa-solid fa-chevron-${isGroupOpen ? 'down' : 'right'}`}
                            />
                          </button>
                        ) : (
                          <span className="auth-tree-spacer" aria-hidden="true" />
                        )}
                        <span className="auth-menu-label">{group.label}</span>
                      </td>
                      <td>
                        <PermSwitch
                          checked={groupPerm.access}
                          disabled={false}
                          onChange={(value) => updatePerm(group.id, null, 'access', value)}
                        />
                      </td>
                      <td>
                        <PermSwitch
                          checked={groupPerm.reporting}
                          disabled={parentAccessOff}
                          onChange={(value) => updatePerm(group.id, null, 'reporting', value)}
                        />
                      </td>
                    </tr>
                    {children.length && isGroupOpen
                      ? children.map((child, index) => {
                          const perm = getEntry(draftPerms, group.id, child.id);
                          const isLast = index === children.length - 1;
                          return (
                            <tr
                              key={`${group.id}-${child.id}`}
                              className={`auth-row auth-row--child${isLast ? ' is-last' : ''}${parentAccessOff ? ' is-locked' : ''}`}
                            >
                              <td className="auth-cell-menu">
                                <span className="auth-tree-branch" aria-hidden="true" />
                                <span className="auth-menu-label">{child.label}</span>
                              </td>
                              <td>
                                <PermSwitch
                                  checked={perm.access}
                                  disabled={parentAccessOff}
                                  onChange={(value) =>
                                    updatePerm(group.id, child.id, 'access', value)
                                  }
                                />
                              </td>
                              <td>
                                <PermSwitch
                                  checked={perm.reporting}
                                  disabled={parentAccessOff || !perm.access}
                                  onChange={(value) =>
                                    updatePerm(group.id, child.id, 'reporting', value)
                                  }
                                />
                              </td>
                            </tr>
                          );
                        })
                      : null}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="auth-modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            İptal
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            Yetkileri Kaydet
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default AuthPermissionModal;
