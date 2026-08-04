/**
 * İnsan Kaynakları → Akademik
 * Kaynak access-control: humanResources.academicStaff → akademik_kadro.html
 * Mevcut Akademik Kadro sayfası yeniden kullanılır (dosya değiştirilmez).
 */
import AcademicStaff from '../akademik-kadro/AcademicStaff';

function AcademicPersonnel() {
  return <AcademicStaff />;
}

export default AcademicPersonnel;
