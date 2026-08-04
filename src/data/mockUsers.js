import { ROLES, getPermissionsByRole } from '../config/roleConfig';
import { PERMISSIONS } from '../config/permissionConfig';

/**
 * Mock kullanıcılar — gerçek backend gelene kadar login için kullanılır.
 * password alanı yalnızca kimlik doğrulama sırasında okunur; localStorage'a yazılmaz.
 */
export const mockUsers = [
  {
    id: 1,
    name: 'Örnek Kullanıcı',
    username: 'ornek.kullanici',
    password: 'demo123',
    role: ROLES.DEPARTMENT_HEAD,
    permissions: [
      PERMISSIONS.DASHBOARD_VIEW,
      PERMISSIONS.STUDENT_VIEW,
      PERMISSIONS.STUDENT_OVERVIEW_VIEW,
      PERMISSIONS.STUDENT_FACULTIES_VIEW,
    ],
  },
  {
    id: 2,
    name: 'Sistem Yöneticisi',
    username: 'sistem.yonetici',
    password: 'admin123',
    role: ROLES.SYSTEM_ADMIN,
    permissions: getPermissionsByRole(ROLES.SYSTEM_ADMIN),
  },
  {
    id: 3,
    name: 'Rektör',
    username: 'rektor',
    password: 'demo123',
    role: ROLES.RECTOR,
    permissions: getPermissionsByRole(ROLES.RECTOR),
  },
  {
    id: 4,
    name: 'Genel Sekreter',
    username: 'genel.sekreter',
    password: 'demo123',
    role: ROLES.GENERAL_SECRETARY,
    permissions: getPermissionsByRole(ROLES.GENERAL_SECRETARY),
  },
  {
    id: 5,
    name: 'İdari Personel',
    username: 'idari.personel',
    password: 'demo123',
    role: ROLES.ADMINISTRATIVE_STAFF,
    permissions: getPermissionsByRole(ROLES.ADMINISTRATIVE_STAFF),
  },
  {
    id: 6,
    name: 'Akademik Personel',
    username: 'akademik.personel',
    password: 'demo123',
    role: ROLES.ACADEMIC_STAFF,
    permissions: getPermissionsByRole(ROLES.ACADEMIC_STAFF),
  },
];

export function findMockUser(username, password) {
  return (
    mockUsers.find(
      (user) => user.username === username && user.password === password
    ) ?? null
  );
}
