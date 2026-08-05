import { Navigate, Route, Routes } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import MainLayout from '../layouts/MainLayout';
import Login from '../pages/auth/Login';
import Dashboard from '../pages/dashboard/Dashboard';
import StudentOverview from '../pages/ogrenci-yonetimi/StudentOverview';
import StudentFaculties from '../pages/ogrenci-yonetimi/StudentFaculties';
import StudentDepartments from '../pages/ogrenci-yonetimi/StudentDepartments';
import StudentTurkeyMap from '../pages/ogrenci-yonetimi/StudentTurkeyMap';
import StudentInternationalMap from '../pages/ogrenci-yonetimi/StudentInternationalMap';
import StudentGraduates from '../pages/ogrenci-yonetimi/StudentGraduates';
import AcademicStaff from '../pages/akademik-kadro/AcademicStaff';
import HumanResourcesOverview from '../pages/insan-kaynaklari/HumanResourcesOverview';
import AcademicPersonnel from '../pages/insan-kaynaklari/AcademicPersonnel';
import AdministrativePersonnel from '../pages/insan-kaynaklari/AdministrativePersonnel';
import FacultiesDepartments from '../pages/fakulteler-bolumler/FacultiesDepartments';
import AcademicPublications from '../pages/akademik-yayinlar/AcademicPublications';
import Projects from '../pages/projeler/Projects';
import Scholarships from '../pages/surdurulebilirlik/Scholarships';
import Dormitories from '../pages/surdurulebilirlik/Dormitories';
import Lodgings from '../pages/surdurulebilirlik/Lodgings';
import Cafeteria from '../pages/surdurulebilirlik/Cafeteria';
import Parking from '../pages/surdurulebilirlik/Parking';
import Donations from '../pages/surdurulebilirlik/Donations';
import Consumption from '../pages/surdurulebilirlik/Consumption';
import Events from '../pages/surdurulebilirlik/Events';
import IncomeData from '../pages/finans/IncomeData';
import ExpenseData from '../pages/finans/ExpenseData';
import AdministrativeFinancialData from '../pages/finans/AdministrativeFinancialData';
import AssetsOverview from '../pages/varliklar/AssetsOverview';
import ReportingAnalytics from '../pages/raporlama-analiz/ReportingAnalytics';
import AccountSettings from '../pages/sistem-ayarlari/AccountSettings';
import RolePermissionManagement from '../pages/sistem-ayarlari/RolePermissionManagement';
import UniversityInformation from '../pages/sistem-ayarlari/UniversityInformation';
import DataManagement from '../pages/sistem-ayarlari/DataManagement';
import ProtectedRoute from './ProtectedRoute';
import {
  ACADEMIC_STAFF_PATH,
  ASSETS_PATH,
  CAFETERIA_PATH,
  CONSUMPTION_PATH,
  DASHBOARD_PATH,
  DEFAULT_AUTHENTICATED_PATH,
  DONATION_PATH,
  DORMITORY_PATH,
  EVENT_PATH,
  FACULTIES_DEPARTMENTS_PATH,
  FINANCE_ADMINISTRATIVE_PATH,
  FINANCE_EXPENSE_PATH,
  FINANCE_INCOME_PATH,
  HR_ACADEMIC_PATH,
  HR_ADMINISTRATIVE_PATH,
  HR_OVERVIEW_PATH,
  LODGING_PATH,
  LOGIN_PATH,
  PARKING_PATH,
  PROJECTS_PATH,
  PUBLICATIONS_PATH,
  REPORTING_PATH,
  SCHOLARSHIP_PATH,
  STUDENT_DEPARTMENTS_PATH,
  STUDENT_FACULTIES_PATH,
  STUDENT_GRADUATES_PATH,
  STUDENT_INTERNATIONAL_MAP_PATH,
  STUDENT_OVERVIEW_PATH,
  STUDENT_TURKEY_MAP_PATH,
  SYSTEM_ACCOUNT_PATH,
  SYSTEM_DATA_PATH,
  SYSTEM_ROLES_PATH,
  SYSTEM_UNIVERSITY_PATH,
} from './routeConfig';

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={DEFAULT_AUTHENTICATED_PATH} replace />}
      />

      <Route element={<AuthLayout />}>
        <Route path={LOGIN_PATH} element={<Login />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path={DASHBOARD_PATH} element={<Dashboard />} />
        <Route path={STUDENT_OVERVIEW_PATH} element={<StudentOverview />} />
        <Route path={STUDENT_FACULTIES_PATH} element={<StudentFaculties />} />
        <Route path={STUDENT_DEPARTMENTS_PATH} element={<StudentDepartments />} />
        <Route path={STUDENT_TURKEY_MAP_PATH} element={<StudentTurkeyMap />} />
        <Route
          path={STUDENT_INTERNATIONAL_MAP_PATH}
          element={<StudentInternationalMap />}
        />
        <Route path={STUDENT_GRADUATES_PATH} element={<StudentGraduates />} />
        <Route path={ACADEMIC_STAFF_PATH} element={<AcademicStaff />} />
        <Route path={HR_OVERVIEW_PATH} element={<HumanResourcesOverview />} />
        <Route path={HR_ACADEMIC_PATH} element={<AcademicPersonnel />} />
        <Route
          path={HR_ADMINISTRATIVE_PATH}
          element={<AdministrativePersonnel />}
        />
        <Route
          path={FACULTIES_DEPARTMENTS_PATH}
          element={<FacultiesDepartments />}
        />
        <Route path={PUBLICATIONS_PATH} element={<AcademicPublications />} />
        <Route path={PROJECTS_PATH} element={<Projects />} />
        <Route path={SCHOLARSHIP_PATH} element={<Scholarships />} />
        <Route path={DORMITORY_PATH} element={<Dormitories />} />
        <Route path={LODGING_PATH} element={<Lodgings />} />
        <Route path={CAFETERIA_PATH} element={<Cafeteria />} />
        <Route path={PARKING_PATH} element={<Parking />} />
        <Route path={DONATION_PATH} element={<Donations />} />
        <Route path={CONSUMPTION_PATH} element={<Consumption />} />
        <Route path={EVENT_PATH} element={<Events />} />
        <Route path={ASSETS_PATH} element={<AssetsOverview />} />
        <Route path={FINANCE_INCOME_PATH} element={<IncomeData />} />
        <Route path={FINANCE_EXPENSE_PATH} element={<ExpenseData />} />
        <Route
          path={FINANCE_ADMINISTRATIVE_PATH}
          element={<AdministrativeFinancialData />}
        />
        <Route path={REPORTING_PATH} element={<ReportingAnalytics />} />
        <Route path={SYSTEM_ACCOUNT_PATH} element={<AccountSettings />} />
        <Route path={SYSTEM_ROLES_PATH} element={<RolePermissionManagement />} />
        <Route path={SYSTEM_UNIVERSITY_PATH} element={<UniversityInformation />} />
        <Route path={SYSTEM_DATA_PATH} element={<DataManagement />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
