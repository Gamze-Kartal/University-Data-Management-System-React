import { useCallback, useEffect, useMemo, useState } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import OrgTree from '../../components/common/OrgTree';
import AuthPermissionModal from '../../components/modals/AuthPermissionModal';
import { menuConfig } from '../../config/menuConfig';
import { orgTreeData } from '../../data/orgTreeData';
import '../../styles/student-widgets.css';
import './RolePermissionManagement.css';

const DEMO_PERMS_PREFIX = 'udms_demo_user_perms_';

function cloneTree(node) {
  return JSON.parse(JSON.stringify(node));
}

function findPersonById(node, personId) {
  if (node.people) {
    const hit = node.people.find((p) => p.id === personId);
    if (hit) return { person: hit, roleTitle: node.title };
  }
  if (!node.children) return null;
  for (const child of node.children) {
    const found = findPersonById(child, personId);
    if (found) return found;
  }
  return null;
}

function setPersonActiveInTree(node, personId, active) {
  const next = cloneTree(node);

  function walk(n) {
    if (n.people) {
      n.people.forEach((p) => {
        if (p.id === personId) p.active = active;
      });
    }
    n.children?.forEach(walk);
  }

  walk(next);
  return next;
}

function buildDefaultPermissions(preset) {
  const perms = {};

  menuConfig.forEach((group) => {
    let base;

    if (preset === 'full') {
      base = { access: true, reporting: true };
    } else if (preset === 'read') {
      base = { access: true, reporting: false };
    } else if (preset === 'none') {
      base = { access: false, reporting: false };
    } else {
      const allowed = [
        'dashboard',
        'student-management',
        'human-resources',
        'faculties-departments',
      ];
      const access = allowed.includes(group.id);
      base = { access, reporting: group.id === 'dashboard' };
    }

    perms[group.id] = { access: base.access, reporting: base.reporting };

    if (group.children?.length) {
      perms[group.id].children = {};
      group.children.forEach((child) => {
        perms[group.id].children[child.id] = {
          access: base.access,
          reporting: base.reporting,
        };
      });
    }
  });

  return perms;
}

function loadDemoPermissions(person) {
  try {
    const raw = localStorage.getItem(`${DEMO_PERMS_PREFIX}${person.id}`);
    if (raw) return JSON.parse(raw);
  } catch {
    /* demo store — ignore parse errors */
  }
  return buildDefaultPermissions(person.preset);
}

function saveDemoPermissions(personId, perms) {
  localStorage.setItem(`${DEMO_PERMS_PREFIX}${personId}`, JSON.stringify(perms));
}

function RolePermissionManagement() {
  const [treeData, setTreeData] = useState(() => cloneTree(orgTreeData));
  const [expandedNodes, setExpandedNodes] = useState(() => new Set());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [selectedRoleTitle, setSelectedRoleTitle] = useState('');
  const [modalInitialPerms, setModalInitialPerms] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  const toggleNode = useCallback((nodeId) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) next.delete(nodeId);
      else next.add(nodeId);
      return next;
    });
  }, []);

  const handlePersonActiveChange = useCallback(
    (personId, active) => {
      setTreeData((prev) => {
        const found = findPersonById(prev, personId);
        if (found) {
          showToast(
            `${found.person.name} ${active ? 'aktif' : 'pasif'} duruma getirildi.`,
            'info',
          );
        }
        return setPersonActiveInTree(prev, personId, active);
      });
    },
    [showToast],
  );

  const handlePersonDetail = useCallback((personId) => {
    const found = findPersonById(treeData, personId);
    if (!found) return;
    setSelectedPerson(found.person);
    setSelectedRoleTitle(found.roleTitle);
    setModalInitialPerms(loadDemoPermissions(found.person));
    setModalOpen(true);
  }, [treeData]);

  const handleModalClose = useCallback(() => {
    setModalOpen(false);
    setSelectedPerson(null);
    setSelectedRoleTitle('');
    setModalInitialPerms({});
  }, []);

  const handleModalSave = useCallback(
    (draftPerms) => {
      if (!selectedPerson) return;
      try {
        saveDemoPermissions(selectedPerson.id, draftPerms);
        showToast(`${selectedPerson.name} için yetkiler kaydedildi.`);
        handleModalClose();
      } catch {
        showToast('Yetkiler kaydedilemedi.', 'error');
      }
    },
    [selectedPerson, showToast, handleModalClose],
  );

  const toastIcon = useMemo(() => {
    if (!toast) return null;
    if (toast.type === 'error') {
      return { className: 'fa-solid fa-circle-xmark', color: 'var(--danger)' };
    }
    if (toast.type === 'info') {
      return { className: 'fa-solid fa-circle-info', color: 'var(--accent-indigo-light, #5e72e4)' };
    }
    return { className: 'fa-solid fa-circle-check', color: 'var(--accent-emerald, #2dce89)' };
  }, [toast]);

  const toastBorderColor = useMemo(() => {
    if (!toast) return undefined;
    if (toast.type === 'error') return 'var(--danger)';
    if (toast.type === 'info') return 'var(--accent-indigo, #5e72e4)';
    return 'var(--accent-emerald, #2dce89)';
  }, [toast]);

  return (
    <div className="role-permission-page system-settings-page">
      <div className="panel-header">
        <h3>Rol &amp; Yetki Yönetimi</h3>
        <p>
          Organizasyon hiyerarşisinde rolleri genişletin, kişileri listeleyin ve detaydan
          erişim/raporlama yetkilerini yönetin.
        </p>
      </div>

      <OrgTree
        treeData={treeData}
        expandedNodes={expandedNodes}
        onToggleNode={toggleNode}
        onPersonActiveChange={handlePersonActiveChange}
        onPersonDetail={handlePersonDetail}
      />

      {modalOpen && selectedPerson ? (
        <AuthPermissionModal
          key={selectedPerson.id}
          open={modalOpen}
          person={selectedPerson}
          roleTitle={selectedRoleTitle}
          initialPerms={modalInitialPerms}
          onClose={handleModalClose}
          onSave={handleModalSave}
        />
      ) : null}

      <div className="toast-container">
        <div
          className={`toast${toast ? ' show' : ''}`}
          style={toast ? { borderLeftColor: toastBorderColor } : undefined}
        >
          {toastIcon ? (
            <i
              className={toastIcon.className}
              style={{ color: toastIcon.color }}
            />
          ) : (
            <i className="fa-solid fa-circle-check" />
          )}
          <span>{toast?.message ?? ''}</span>
        </div>
      </div>
    </div>
  );
}

export default RolePermissionManagement;
