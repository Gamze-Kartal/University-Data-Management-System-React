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
import AcademicStaff from '../pages/akademik-kadro/AcademicStaff';
import HumanResourcesOverview from '../pages/insan-kaynaklari/HumanResourcesOverview';
import AcademicPersonnel from '../pages/insan-kaynaklari/AcademicPersonnel';
import AdministrativePersonnel from '../pages/insan-kaynaklari/AdministrativePersonnel';
import FacultiesDepartments from '../pages/fakulteler-bolumler/FacultiesDepartments';
import ProtectedRoute from './ProtectedRoute';
import {
  ACADEMIC_STAFF_PATH,
  DASHBOARD_PATH,
  DEFAULT_AUTHENTICATED_PATH,
  FACULTIES_DEPARTMENTS_PATH,
  HR_ACADEMIC_PATH,
  HR_ADMINISTRATIVE_PATH,
  HR_OVERVIEW_PATH,
  LOGIN_PATH,
  STUDENT_DEPARTMENTS_PATH,
  STUDENT_FACULTIES_PATH,
  STUDENT_INTERNATIONAL_MAP_PATH,
  STUDENT_OVERVIEW_PATH,
  STUDENT_TURKEY_MAP_PATH,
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
      </Route>
    </Routes>
  );
}

export default AppRoutes;
