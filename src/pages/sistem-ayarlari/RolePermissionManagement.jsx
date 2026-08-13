import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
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
  const [rolesApiData, setRolesApiData] = useState(null);

  useEffect(() => {
  axios
    .get('http://95.183.228.230:8080/api/settings/roles')
    .then((response) => {
      setRolesApiData(response.data);
    })
    .catch((error) => {
      console.error('Rol verileri alınamadı:', error);
    });
}, []);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);
const apiTreeData = useMemo(() => {
  const users = rolesApiData?.userList;
  const hierarchy = rolesApiData?.hierarchyList;


  if (!Array.isArray(users) || users.length === 0) {
    return treeData;
  }

  const groupedUsers = users.reduce((groups, user) => {
    const roleTitle = user.titleOrRole || 'Diğer';

    if (!groups[roleTitle]) {
      groups[roleTitle] = [];
    }

    groups[roleTitle].push({
      id: user.email,
      name: user.fullName,
      email: user.email,
      userId: user.userId ?? null,
      preset: 'default',
      active:
  (localStorage.getItem(`user-status-${user.email}`) ?? user.status) === 'Aktif',
      apiUser: true,
    });

    return groups;
  }, {});

  return {
  id: 'api-users',
  title: 'Sistem Kullanıcıları',
  people: [],
  children: [
    {
      id: 'api-roles',
      title: 'Kullanıcı Rolleri',
      people: [],
      children: Object.entries(groupedUsers).map(
        ([roleTitle, people], index) => ({
          id: `api-role-${index}`,
          title: roleTitle,
          people,
        })
      ),
    },
    {
      id: 'api-hierarchy',
      title: 'Organizasyon Özeti',
      people: [],
      children: Array.isArray(hierarchy)
        ? hierarchy.map((item, index) => ({
            id: `api-hierarchy-${index}`,
            title: `${item.roleOrDepartmentName} (${item.userCount})`,
            people: [],
          }))
        : [],
    },
  ],
};
}, [rolesApiData, treeData]);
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
    const found = findPersonById(apiTreeData, personId);

    if (!found) return;

    if (found.person.apiUser) {
      setRolesApiData((prev) => {
        localStorage.setItem(
  `user-status-${personId}`,
  active ? 'Aktif' : 'Pasif'
);
        if (!prev || !Array.isArray(prev.userList)) return prev;

        return {
          ...prev,
          userList: prev.userList.map((user) =>
            user.email === personId
              ? {
                  ...user,
                  status: active ? 'Aktif' : 'Pasif',
                }
              : user
          ),
        };
      });

      showToast(
        `${found.person.name} durumu ${active ? 'Aktif' : 'Pasif'} olarak değiştirildi.`
      );

      return;
    }

    setTreeData((prev) =>
      setPersonActiveInTree(prev, personId, active)
    );
  },
  [apiTreeData, showToast],
);

  
    
const handlePersonDetail = useCallback(async (personId) => {
  const found = findPersonById(apiTreeData, personId);

  if (!found) return;


  let permissions = loadDemoPermissions(found.person);
  const hasLocalPermissions =
  localStorage.getItem(`${DEMO_PERMS_PREFIX}${found.person.id}`) !== null;

if (hasLocalPermissions) {
  setSelectedPerson(found.person);
  setSelectedRoleTitle(found.roleTitle);
  setModalInitialPerms(permissions);
  setModalOpen(true);
  return;
}

  try {
    const response = await axios.get(
      'http://95.183.228.230:8080/api/settings/roles/permissions'
    );

    const apiPerson = response.data;

    if (
      apiPerson?.email &&
      apiPerson.email === found.person.email &&
      Array.isArray(apiPerson.permissionList)
    ) {
      permissions = {};

const menuIdMap = {
  Dashboard: 'dashboard',
  'Öğrenci Yönetimi': 'student-management',
  Finans: 'finance',
};

apiPerson.permissionList.forEach((permission) => {
  const menuId = menuIdMap[permission.menuName];

  if (!menuId) return;

  permissions[menuId] = {
    access: permission.canAccess,
    reporting: permission.canReport,
    children: {},
  };
});

    } else {
      console.log(
        'API farklı kullanıcı döndürdü, local yetkiler kullanılıyor.'
      );
    }
  } catch (error) {
    console.error('Yetkiler API’den alınamadı:', error);
  }

  setSelectedPerson(found.person);
  setSelectedRoleTitle(found.roleTitle);
  setModalInitialPerms(permissions);
  setModalOpen(true);
}, [apiTreeData]);
  const handleModalClose = useCallback(() => {
    setModalOpen(false);
    setSelectedPerson(null);
    setSelectedRoleTitle('');
    setModalInitialPerms({});
  }, []);

  const handleModalSave = useCallback(
  async (draftPerms) => {
    if (!selectedPerson) return;

    const payload = {
      titleOrRole: selectedRoleTitle,
      fullName: selectedPerson.name,
      permissionList: [
        {
          menuName: 'Dashboard',
          canAccess: Boolean(draftPerms.dashboard?.access),
          canReport: Boolean(draftPerms.dashboard?.reporting),
        },
        {
          menuName: 'Öğrenci Yönetimi',
          canAccess: Boolean(draftPerms['student-management']?.access),
          canReport: Boolean(draftPerms['student-management']?.reporting),
        },
        {
          menuName: 'Finans',
          canAccess: Boolean(draftPerms.finance?.access),
          canReport: Boolean(draftPerms.finance?.reporting),
        },
      ],
      email: selectedPerson.email,
    };

    try {
     await axios.put(
  'http://95.183.228.230:8080/api/settings/roles/permissions',
  payload
);


      saveDemoPermissions(selectedPerson.id, draftPerms);

      showToast(`${selectedPerson.name} için yetkiler kaydedildi.`);
      handleModalClose();
    } catch (error) {
      console.error('Yetkiler güncellenemedi:', error);
      showToast('Yetkiler kaydedilemedi.', 'error');
    }
  },
  [selectedPerson, selectedRoleTitle, showToast, handleModalClose],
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
        treeData={apiTreeData}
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
