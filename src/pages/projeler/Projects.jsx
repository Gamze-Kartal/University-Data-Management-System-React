import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import ProjectDetailModal from '../../components/modals/ProjectDetailModal';
import {
  computeProjectKpis,
  filterProjects,
  formatCount,
  formatMoney,
  getProjectTypes,
  getProjectUnits,
  statusClass,
  typeClass,
} from '../../data/projectsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Projects.css';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [summary, setSummary] = useState(null);
  useEffect(() => {
  axios
    .get('http://95.183.228.230:8080/api/projects')
    .then((response) => {
      console.log('API’den gelen projeler:', response.data);
      setProjects(response.data);
    })
    .catch((error) => {
      console.error('Projeler alınamadı:', error);
    });

  axios
    .get('http://95.183.228.230:8080/api/projects/summary')
    .then((response) => {
      console.log('API’den gelen proje özeti:', response.data);
      setSummary(response.data);
    })
    .catch((error) => {
      console.error('Proje özeti alınamadı:', error);
    });
}, []);
  const [draftName, setDraftName] = useState('');
  const [draftManager, setDraftManager] = useState('');
  const [draftType, setDraftType] = useState('');
  const [draftUnit, setDraftUnit] = useState('');
  const [appliedFilters, setAppliedFilters] = useState({
    nameQuery: '',
    managerQuery: '',
    type: '',
    unit: '',
  });
  const [selectedProject, setSelectedProject] = useState(null);

  const kpis = useMemo(() => {
  if (summary) {
    return {
      totalProjects: summary.totalProjectCount,
      totalBudget: summary.totalBudget,
      remainingBudget: summary.remainingBudget,
      activeCount: summary.activeProjectCount,
      completedCount: summary.completedProjectCount,
      avgBudget: summary.averageProjectBudget,
    };
  }

  return computeProjectKpis(projects);
}, [summary, projects]);
  const typeOptions = useMemo(
  () => [...new Set(projects.map((p) => p.projectType).filter(Boolean))],
  [projects]
);
  const unitOptions = useMemo(
  () => [...new Set(projects.map((p) => p.unitName).filter(Boolean))],
  [projects]
);
  const filteredRows = useMemo(() => {
  const normalize = (value) =>
    String(value ?? '').toLocaleLowerCase('tr-TR');

  return projects.filter((p) => {
    const nameMatch = normalize(p.projectName).includes(
      normalize(appliedFilters.nameQuery)
    );

    const managerMatch = normalize(p.managerFullName).includes(
      normalize(appliedFilters.managerQuery)
    );

    const typeMatch =
      !appliedFilters.type || p.projectType === appliedFilters.type;

    const unitMatch =
      !appliedFilters.unit || p.unitName === appliedFilters.unit;

    return nameMatch && managerMatch && typeMatch && unitMatch;
  });
}, [projects, appliedFilters]);
async function openProjectDetail(projectId) {
  try {
    const response = await axios.get(
      `http://95.183.228.230:8080/api/projects/${projectId}`
    );

    const data = response.data;

    setSelectedProject({
      ...data,

      projectId: projectId,

      id: data.projectNo,
      projectNo: data.projectNo,

      name: data.projectName,
      projectName: data.projectName,

      manager: data.managerFullName,
      managerFullName: data.managerFullName,

      type: data.projectType,
      projectType: data.projectType,

      unit: data.unitName,
      unitName: data.unitName,

      progress: data.progressPercentage,
      progressPercentage: data.progressPercentage,

      startDate: data.startDate,
      endDate: data.endDate,

      totalBudget: data.totalBudget,
      spentBudget: data.spentBudget,
      remainingBudget: data.remainingBudget,

      status: data.status,
    });
  } catch (error) {
    console.error('Proje detayı alınamadı:', error);
  }
}
  function applyFilters() {
    setAppliedFilters({
      nameQuery: draftName,
      managerQuery: draftManager,
      type: draftType,
      unit: draftUnit,
    });
  }

  function clearFilters() {
    setDraftName('');
    setDraftManager('');
    setDraftType('');
    setDraftUnit('');
    setAppliedFilters({
      nameQuery: '',
      managerQuery: '',
      type: '',
      unit: '',
    });
  }

  function onFilterKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyFilters();
    }
  }

  return (
    <div className="projects-module">
      <section className="kpi-grid" aria-label="Proje istatistikleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Proje</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-folder-open" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{formatCount(kpis.totalProjects)}</h3>
            <div className="kpi-subtext">
              <span>Aktif araştırma projeleri</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Toplam Bütçe</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-coins" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{formatMoney(kpis.totalBudget)}</h3>
            <div className="kpi-subtext">
              <span>Proje toplam bütçesi</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Kalan Bütçe</span>
            <div className="kpi-icon icon-cyan">
              <i className="fa-solid fa-wallet" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{formatMoney(kpis.remainingBudget)}</h3>
            <div className="kpi-subtext">
              <span>Kullanılabilir fon</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Aktif Proje</span>
            <div className="kpi-icon icon-purple">
              <i className="fa-solid fa-play" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{formatCount(kpis.activeCount)}</h3>
            <div className="kpi-subtext">
              <span>Devam eden projeler</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Tamamlanan</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-circle-check" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{formatCount(kpis.completedCount)}</h3>
            <div className="kpi-subtext">
              <span>Biten projeler</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Ortalama Bütçe</span>
            <div className="kpi-icon icon-rose">
              <i className="fa-solid fa-chart-simple" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{formatMoney(kpis.avgBudget)}</h3>
            <div className="kpi-subtext">
              <span>Proje başına ortalama</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-card project-list-card" aria-label="Proje listesi">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Proje Listesi
            </h2>
            <p>
              Üniversite bünyesindeki araştırma projelerini ve bütçe durumlarını
              inceleyin.
            </p>
          </div>
        </div>

        <div className="project-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterProjectName">Proje Adı</label>
            <input
              className="form-control"
              type="search"
              id="filterProjectName"
              placeholder="Proje adı ara"
              autoComplete="off"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onKeyDown={onFilterKeyDown}
            />
          </div>
          <div className="filter-field">
            <label htmlFor="filterManager">Yürütücü Ad Soyad</label>
            <input
              className="form-control"
              type="search"
              id="filterManager"
              placeholder="Yürütücü ara"
              autoComplete="off"
              value={draftManager}
              onChange={(e) => setDraftManager(e.target.value)}
              onKeyDown={onFilterKeyDown}
            />
          </div>
          <div className="filter-field">
            <label htmlFor="filterType">Proje Türü</label>
            <select
              className="form-control"
              id="filterType"
              value={draftType}
              onChange={(e) => setDraftType(e.target.value)}
            >
              <option value="">Tüm proje türleri</option>
              {typeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="filterUnit">Birim Adı</label>
            <select
              className="form-control"
              id="filterUnit"
              value={draftUnit}
              onChange={(e) => setDraftUnit(e.target.value)}
            >
              <option value="">Tüm birimler</option>
              {unitOptions.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-actions">
            <button
              type="button"
              className="filter-apply-btn"
              onClick={applyFilters}
            >
              Tamam
            </button>
            <button
              type="button"
              className="filter-clear-btn"
              onClick={clearFilters}
            >
              Temizle
            </button>
          </div>
        </div>

        <div className="project-table-wrap">
          <table className="project-table">
            <thead>
              <tr>
                <th className="col-id">Proje No</th>
                <th className="col-name">Proje Adı</th>
                <th className="col-manager">Yürütücü Ad Soyad</th>
                <th className="col-type">Proje Türü</th>
                <th className="col-unit">Birim Adı</th>
                <th className="col-progress">İlerleme</th>
                <th className="col-status">Durum</th>
                <th className="col-action">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {!filteredRows.length ? (
                <tr>
                  <td colSpan={8} className="project-empty">
                    Seçilen filtrelere uygun proje bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredRows.map((p) => (
                  <tr key={p.projectId}>
                    <td className="col-id">
                      <span className="cell-ellipsis" title={p.projectNo}>
                        {p.projectNo}
                      </span>
                    </td>
                    <td className="col-name">
                      <span
                        className="cell-ellipsis project-name"
                        title={p.projectName}
                      >
                        {p.projectName}
                      </span>
                    </td>
                    <td className="col-manager">
                      <span className="cell-ellipsis" title={p.managerFullName}>
                        {p.managerFullName}
                      </span>
                    </td>
                    <td className="col-type">
                      <span className={`badge-type ${typeClass(p.projectType)}`}>
                        {p.projectType}
                      </span>
                    </td>
                    <td className="col-unit">
                      <span className="cell-ellipsis" title={p.unitName}>
                        {p.unitName}
                      </span>
                    </td>
                    <td className="col-progress">
                      <div className="progress-cell">
                        <span className="pct">%{p.progressPercentage}</span>
                        <div className="progress-bar" aria-hidden="true">
                          <span
                            style={{
                              width: `${Math.max(0, Math.min(100, p.progressPercentage))}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="col-status">
                      <span className={`badge-status ${statusClass(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="col-action">
                      <button
                        type="button"
                        className="btn-view-project"
                        onClick={() => openProjectDetail(p.projectId)}
                      >
                        <i className="fa-solid fa-eye" aria-hidden="true" />{' '}
                        Detayı Gör
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default Projects;
