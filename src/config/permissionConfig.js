/**
 * Permission sabitleri.
 * Ana menü, alt menü ve işlem yetkileri birbirinden bağımsızdır.
 * Ana menü yetkisi, alt menü yetkilerini otomatik açmaz.
 */

export const PERMISSIONS = {
  // Dashboard
  DASHBOARD_VIEW: 'dashboard.view',

  // Öğrenci Yönetimi — ana menü
  STUDENT_VIEW: 'student.view',
  // Öğrenci Yönetimi — alt menüler
  STUDENT_OVERVIEW_VIEW: 'student.overview.view',
  STUDENT_FACULTIES_VIEW: 'student.faculties.view',
  STUDENT_DEPARTMENTS_VIEW: 'student.departments.view',
  STUDENT_MAP_TURKEY_VIEW: 'student.map.turkey.view',
  STUDENT_MAP_INTERNATIONAL_VIEW: 'student.map.international.view',
  // Öğrenci Yönetimi — işlemler
  STUDENT_CREATE: 'student.create',
  STUDENT_EDIT: 'student.edit',
  STUDENT_DELETE: 'student.delete',

  // İnsan Kaynakları — ana menü
  HUMAN_RESOURCES_VIEW: 'human_resources.view',
  // İnsan Kaynakları — alt menüler
  HUMAN_RESOURCES_ACADEMIC_VIEW: 'human_resources.academic.view',
  HUMAN_RESOURCES_ADMINISTRATIVE_VIEW: 'human_resources.administrative.view',

  // Akademik Kadro
  ACADEMIC_STAFF_VIEW: 'academic_staff.view',

  // Fakülteler ve Bölümler
  FACULTIES_DEPARTMENTS_VIEW: 'faculties_departments.view',

  // Akademik Yayınlar
  PUBLICATIONS_VIEW: 'publications.view',
  PUBLICATIONS_CREATE: 'publications.create',
  PUBLICATIONS_EDIT: 'publications.edit',
  PUBLICATIONS_DELETE: 'publications.delete',

  // Projeler
  PROJECTS_VIEW: 'projects.view',
  PROJECTS_CREATE: 'projects.create',
  PROJECTS_EDIT: 'projects.edit',
  PROJECTS_DELETE: 'projects.delete',

  // Burs / Bağış / Etkinlik
  SCHOLARSHIP_VIEW: 'scholarship.view',
  DONATION_VIEW: 'donation.view',
  EVENT_VIEW: 'event.view',

  // Finans — ana menü
  FINANCE_VIEW: 'finance.view',
  // Finans — alt menüler
  FINANCE_INCOME_VIEW: 'finance.income.view',
  FINANCE_EXPENSE_VIEW: 'finance.expense.view',

  // Sistem Ayarları — ana menü
  SYSTEM_VIEW: 'system.view',
  // Sistem Ayarları — alt menüler / işlemler
  SYSTEM_USERS_VIEW: 'system.users.view',
  SYSTEM_USERS_CREATE: 'system.users.create',
  SYSTEM_USERS_EDIT: 'system.users.edit',
  SYSTEM_USERS_DELETE: 'system.users.delete',
  SYSTEM_ROLES_VIEW: 'system.roles.view',
  SYSTEM_PERMISSIONS_VIEW: 'system.permissions.view',
  SYSTEM_PERMISSIONS_EDIT: 'system.permissions.edit',
};

/** Tüm permission değerlerinin düz listesi */
export const ALL_PERMISSIONS = Object.values(PERMISSIONS);
