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
  STUDENT_GRADUATES_VIEW: 'student.graduates.view',
  // Öğrenci Yönetimi — işlemler
  STUDENT_CREATE: 'student.create',
  STUDENT_EDIT: 'student.edit',
  STUDENT_DELETE: 'student.delete',

  // İnsan Kaynakları — ana menü
  HUMAN_RESOURCES_VIEW: 'human_resources.view',
  // İnsan Kaynakları — alt menüler
  HUMAN_RESOURCES_ACADEMIC_VIEW: 'human_resources.academic.view',
  HUMAN_RESOURCES_ADMINISTRATIVE_VIEW: 'human_resources.administrative.view',

  // Akademik Kadro (İnsan Kaynakları altında)
  ACADEMIC_STAFF_VIEW: 'academic_staff.view',

  // Fakülteler ve Bölümler
  FACULTIES_DEPARTMENTS_VIEW: 'faculties_departments.view',

  // Yayınlar & Projeler — ana menü
  PUBLICATIONS_PROJECTS_VIEW: 'publications_projects.view',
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

  // Sürdürülebilirlik — ana menü
  SUSTAINABILITY_VIEW: 'sustainability.view',
  // Sürdürülebilirlik — alt menüler
  SCHOLARSHIP_VIEW: 'sustainability.scholarships.view',
  DORMITORY_VIEW: 'sustainability.dormitories.view',
  LODGING_VIEW: 'sustainability.lodgings.view',
  CAFETERIA_VIEW: 'sustainability.cafeteria.view',
  PARKING_VIEW: 'sustainability.parking.view',
  DONATION_VIEW: 'sustainability.donations.view',
  CONSUMPTION_VIEW: 'sustainability.consumption.view',
  EVENT_VIEW: 'sustainability.events.view',

  // Varlıklar
  ASSETS_VIEW: 'assets.view',

  // Finans — ana menü
  FINANCE_VIEW: 'finance.view',
  // Finans — alt menüler
  FINANCE_INCOME_VIEW: 'finance.income.view',
  FINANCE_EXPENSE_VIEW: 'finance.expense.view',
  FINANCE_ADMINISTRATIVE_VIEW: 'finance.administrative.view',

  // Sistem Ayarları — ana menü
  SYSTEM_VIEW: 'system.view',
  // Sistem Ayarları — alt menüler / işlemler
  SYSTEM_ACCOUNT_VIEW: 'system.account.view',
  SYSTEM_USERS_VIEW: 'system.users.view',
  SYSTEM_USERS_CREATE: 'system.users.create',
  SYSTEM_USERS_EDIT: 'system.users.edit',
  SYSTEM_USERS_DELETE: 'system.users.delete',
  SYSTEM_ROLES_VIEW: 'system.roles.view',
  SYSTEM_PERMISSIONS_VIEW: 'system.permissions.view',
  SYSTEM_PERMISSIONS_EDIT: 'system.permissions.edit',
  SYSTEM_UNIVERSITY_VIEW: 'system.university.view',
  SYSTEM_DATA_VIEW: 'system.data.view',

  // Raporlama & Analiz
  REPORTING_VIEW: 'reporting.view',
};

/** Tüm permission değerlerinin düz listesi */
export const ALL_PERMISSIONS = Object.values(PERMISSIONS);
