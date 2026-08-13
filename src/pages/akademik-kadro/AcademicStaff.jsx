import { useCallback, useMemo, useState, useEffect } from 'react';
import AcademicTitleChart from '../../components/charts/AcademicTitleChart';
import AcademicFacultyChart from '../../components/charts/AcademicFacultyChart';
import AcademicGenderChart from '../../components/charts/AcademicGenderChart';
import AcademicTrendChart from '../../components/charts/AcademicTrendChart';
import AcademicStaffProfileModal from '../../components/modals/AcademicStaffProfileModal';
import { academicApi } from '../../config/academicApi';
import {
  academicStaffKpis,
  facultyData,
  facultyOptions,
  getFacultyDepts,
  getFacultyPersonnel,
  matchesServiceRange,
  normalizeTr,
  serviceFilterOptions,
  titleFilterOptions,
} from '../../data/academicStaffData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './AcademicStaff.css';

function AcademicStaff() {
  const [facultyKey, setFacultyKey] = useState('tumu');
  const [titleDraft, setTitleDraft] = useState('');
  const [deptDraft, setDeptDraft] = useState('');
  const [serviceDraft, setServiceDraft] = useState('');
  const [applied, setApplied] = useState({
    facultyKey: 'tumu',
    title: '',
    dept: '',
    service: '',
  });
  const [selectedPerson, setSelectedPerson] = useState(null);

  // --- BURADAN İTİBARAN API İÇİN EKLEDİĞİMİZ KISIM ---
  const [loading, setLoading] = useState(true);
  const [summaryData, setSummaryData] = useState(null);
  const [chartsData, setChartsData] = useState(null);
  const [staffList, setStaffList] = useState([]);

  useEffect(() => {
    const fetchAcademicData = async () => {
      setLoading(true);
      try {
        const [summary, charts, list] = await Promise.all([
          academicApi.getSummary(),
          academicApi.getChartsData(),
          academicApi.getStaffList()
        ]);
        setSummaryData(summary);
        setChartsData(charts);
        setStaffList(list.academicStaffList || []);
      } catch (error) {
        console.error("Akademik personel verileri çekilemedi:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAcademicData();
  }, []);
  const dynamicKpis = useMemo(() => {
    if (!summaryData) return [];
    
    return [
      {
        id: 1,
        title: 'Toplam Personel',
        value: summaryData.totalAcademicStaffCount || 0,
        sub: 'Aktif akademik kadro',
        icon: 'fa-solid fa-users',
        iconClass: 'icon-primary'
      },
      {
        id: 2,
        title: 'Profesör',
        value: summaryData.professorCount || 0,
        sub: 'Prof. Dr. unvanlı',
        icon: 'fa-solid fa-user-tie',
        iconClass: 'icon-success'
      },
      {
        id: 3,
        title: 'Doçent',
        value: summaryData.associateProfessorCount || 0,
        sub: 'Doç. Dr. unvanlı',
        icon: 'fa-solid fa-user-graduate',
        iconClass: 'icon-warning'
      },
      {
        id: 4,
        title: 'Dr. Öğr. Üyesi',
        value: summaryData.assistantProfessorCount || 0,
        sub: 'Doktor öğretim üyesi',
        icon: 'fa-solid fa-chalkboard-user',
        iconClass: 'icon-info'
      }
    ];
  }, [summaryData]);
 // Grafikler için API verilerini hazırlıyoruz
  const chartDataTitle = useMemo(() => {
    if (!chartsData?.titleDistribution) return null;
    return {
      labels: chartsData.titleDistribution.map(item => item.title),
      values: chartsData.titleDistribution.map(item => item.academicStaffCount)
    };
  }, [chartsData]);

  const chartDataFaculty = useMemo(() => {
    if (!chartsData?.academicStaffCountByFaculty) return null;
    return {
      labels: chartsData.academicStaffCountByFaculty.map(item => item.facultyName),
      values: chartsData.academicStaffCountByFaculty.map(item => item.academicStaffCount)
    };
  }, [chartsData]);

  const chartDataGender = useMemo(() => {
    if (!chartsData?.genderDistribution) return null;
    return {
      labels: chartsData.genderDistribution.map(item => item.gender),
      values: chartsData.genderDistribution.map(item => item.academicStaffCount)
    };
  }, [chartsData]);

  const chartDataTrend = useMemo(() => {
    if (!chartsData?.academicStaffTrend) return null;
    return {
      labels: chartsData.academicStaffTrend.map(item => item.year),
      values: chartsData.academicStaffTrend.map(item => item.academicStaffCount)
    };
  }, [chartsData]);
  const deptOptions = useMemo(() => {
    const seen = new Set();
    const opts = [];
    getFacultyDepts(facultyKey).forEach((d) => {
      if (seen.has(d.name)) return;
      seen.add(d.name);
      opts.push(d.name);
    });
    return opts;
  }, [facultyKey]);

  // Seçilen fakülteye ve API'den gelen personel listesine göre bölümleri ve sayılarını dinamik hesaplıyoruz
  const deptStats = useMemo(() => {
    if (!staffList || staffList.length === 0) return [];

    // Önce seçilen fakülteye göre filtreleyelim (Eğer 'tumu' seçiliyse hepsi gelir)
    const filteredByFaculty = staffList.filter((p) => {
      if (facultyKey === 'tumu') return true;
      // Fakülte adını eşleştiriyoruz (Örn: 'Mühendislik Fakültesi')
      return p.facultyName?.toLowerCase().includes(facultyKey.toLowerCase());
    });

    // Bölümlere göre gruplayıp sayalım
    const deptMap = {};
    filteredByFaculty.forEach((p) => {
      const deptName = p.departmentName || 'Diğer';
      if (!deptMap[deptName]) {
        deptMap[deptName] = {
          name: deptName,
          count: 0,
          facultyKey: facultyKey,
        };
      }
      deptMap[deptName].count += 1;
    });

    return Object.values(deptMap);
  }, [staffList, facultyKey]);

  const tableRows = useMemo(() => {
    return staffList.filter((p) => {
      // Fakülte kontrolü (Eğer 'tumu' seçiliyse hepsi geçer)
      // (Kendi sistemindeki facultyKey yapısına göre burayı uyarlayabilirsin, şu anlık isim üzerinden eşleştiriyoruz)
      const facultyOk = applied.facultyKey === 'tumu' || p.facultyName?.toLowerCase().includes(applied.facultyKey.toLowerCase());
      
      const titleOk = !applied.title || p.academicTitle === applied.title;
      const deptOk = !applied.dept || p.departmentName === applied.dept;
      // Not: serviceOk (hizmet yılı filtresi) geçici olarak devre dışı, çünkü API "12 yıl" olarak string dönüyor,
      // ileride parse edilip kullanılabilir.
      
      return facultyOk && titleOk && deptOk;
    });
  }, [applied, staffList]);

  const handleFacultyChange = useCallback((e) => {
    const next = e.target.value;
    setFacultyKey(next);
    setDeptDraft((prev) => {
      const depts = getFacultyDepts(next).map((d) => d.name);
      return depts.includes(prev) ? prev : '';
    });
  }, []);

  const handleApply = useCallback(() => {
    setApplied({
      facultyKey,
      title: titleDraft,
      dept: deptDraft,
      service: serviceDraft,
    });
  }, [facultyKey, titleDraft, deptDraft, serviceDraft]);

  const handleClear = useCallback(() => {
    setFacultyKey('tumu');
    setTitleDraft('');
    setDeptDraft('');
    setServiceDraft('');
    setApplied({
      facultyKey: 'tumu',
      title: '',
      dept: '',
      service: '',
    });
  }, []);
  const handleDeptCardClick = useCallback((deptName, fKey) => {
    setDeptDraft((prev) => (prev === deptName ? '' : deptName));
    setApplied((prev) => ({
      ...prev,
      dept: prev.dept === deptName ? '' : deptName,
    }));
  }, []);


  return (
    <div className="academic-staff">
      <section className="kpi-grid">
        {dynamicKpis.map((kpi) => (
          <div className="kpi-card" key={kpi.id}>
            <div className="kpi-header">
              <span className="kpi-title">{kpi.title}</span>
              <div className={`kpi-icon ${kpi.iconClass}`}>
                <i className={kpi.icon} />
              </div>
            </div>
            <div className="kpi-body">
              <h3 className="kpi-value">{kpi.value}</h3>
              <div className="kpi-subtext">
                <span>{kpi.sub}</span>
              </div>
            </div>
          </div>
        ))}
      </section>

     <section className="charts-row grid-2">
        <AcademicTitleChart data={chartDataTitle} />
        <AcademicFacultyChart data={chartDataFaculty} />
      </section>

      <section className="charts-row grid-2">
        <AcademicGenderChart data={chartDataGender} />
        <AcademicTrendChart data={chartDataTrend} />
      </section>

      <section className="section-card">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-network-wired icon-title" /> Bölümlere
              Göre Akademisyen Listesi
            </h2>
            <p>
              Fakülte seçerek ilgili bölümlerdeki akademisyen sayılarını ve
              kadroyu detaylı inceleyin.
            </p>
          </div>
        </div>

        <div className="interactive-filter filter-grid">
          <div className="filter-field">
            <label htmlFor="facultySelector">Fakülte Seçin</label>
            <select
              className="form-select"
              id="facultySelector"
              value={facultyKey}
              onChange={handleFacultyChange}
            >
              {facultyOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="titleFilter">Unvan</label>
            <select
              className="form-select"
              id="titleFilter"
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
            >
              {titleFilterOptions.map((opt) => (
                <option key={opt.value || 'all-titles'} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="deptFilter">Bölüm / Uzmanlık</label>
            <select
              className="form-select"
              id="deptFilter"
              value={deptDraft}
              onChange={(e) => setDeptDraft(e.target.value)}
            >
              <option value="">Tüm bölümler</option>
              {deptOptions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="serviceFilter">Hizmet Süresi</label>
            <select
              className="form-select"
              id="serviceFilter"
              value={serviceDraft}
              onChange={(e) => setServiceDraft(e.target.value)}
            >
              {serviceFilterOptions.map((opt) => (
                <option key={opt.value || 'all-service'} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            className="filter-apply-btn"
            onClick={handleApply}
          >
            Tamam
          </button>
          <button
            type="button"
            className="filter-clear-btn"
            onClick={handleClear}
          >
            Temizle
          </button>
        </div>

        <div className="dept-stat-grid">
          {deptStats.map((d) => {
            const isActive = normalizeTr(applied.dept) === normalizeTr(d.name);
            return (
              <button
                type="button"
                className={`dept-stat-card${isActive ? ' is-active' : ''}`}
                key={`${d.facultyKey}-${d.name}`}
                onClick={() => handleDeptCardClick(d.name, d.facultyKey)}
                aria-pressed={isActive}
              >
                <span className="name">{d.name}</span>
                <span className="count">{d.count}</span>
              </button>
            );
          })}
        </div>

        <div
          className="table-responsive personnel-table-scroll"
          style={{ marginTop: 24 }}
        >
          <table className="personnel-table">
            <thead>
              <tr>
                <th>Akademisyen</th>
                <th>Unvan</th>
                <th>Bölüm / Uzmanlık</th>
                <th>Hizmet Süresi</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {!tableRows.length ? (
                <tr>
                  <td colSpan={5} className="personnel-empty">
                    Arama kriterlerine uygun akademisyen bulunamadı.
                  </td>
                </tr>
              ) : (
                tableRows.map((p, index) => (
                  <tr key={p.academicStaffId || index}>
                    <td>
                      <div className="person-cell">
                        <img
                          src={p.profilePhoto || "https://via.placeholder.com/40"}
                          alt={p.fullName}
                          className="person-avatar"
                        />
                        <div>
                          <span className="person-name">{p.fullName}</span>
                          <span className="person-email">{p.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="title-badge title-prof">
                        {p.academicTitle}
                      </span>
                    </td>
                    <td>{p.departmentName}</td>
                    <td>{p.serviceDuration}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-view-profile"
                        onClick={() => setSelectedPerson(p)}
                      >
                        <i className="fa-solid fa-eye" aria-hidden="true" />{' '}
                        Profili Gör
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <AcademicStaffProfileModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </div>
  );
}

export default AcademicStaff;
