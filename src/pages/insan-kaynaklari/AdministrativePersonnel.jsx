import { useCallback, useMemo, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import HrProfileModal from '../../components/modals/HrProfileModal';
import HrUnitStaffModal from '../../components/modals/HrUnitStaffModal';
import {
  administrativeKpis,
  administrativeStaffUnits,
  formatCount,
  genderTotals,
  grandStaffTotal,
  palette,
  rowTotal,
  statusDistributionData,
  titleDistributionData,
} from '../../data/humanResourcesData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './HumanResources.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

const TEXT_COLOR = '#475569';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

function AdministrativePersonnel() {
  const [unitDraft, setUnitDraft] = useState('');
  const [appliedUnit, setAppliedUnit] = useState('');
  const [unitSortKey, setUnitSortKey] = useState('unit');
  const [unitSortAsc, setUnitSortAsc] = useState(true);
  const [unitStaffModalUnit, setUnitStaffModalUnit] = useState(null);
  const [selectedPerson, setSelectedPerson] = useState(null);

  const filteredRows = useMemo(() => {
    return administrativeStaffUnits.filter((row) => {
      if (appliedUnit && row.unit !== appliedUnit) return false;
      return true;
    });
  }, [appliedUnit]);

  const sortedRows = useMemo(() => {
    const rows = filteredRows.slice();
    rows.sort((a, b) => {
      const av =
        unitSortKey === 'unit'
          ? a.unit
          : unitSortKey === 'male'
            ? a.male
            : unitSortKey === 'female'
              ? a.female
              : rowTotal(a);
      const bv =
        unitSortKey === 'unit'
          ? b.unit
          : unitSortKey === 'male'
            ? b.male
            : unitSortKey === 'female'
              ? b.female
              : rowTotal(b);
      if (typeof av === 'string') {
        return (
          av.localeCompare(bv, 'tr', { sensitivity: 'base' }) *
          (unitSortAsc ? 1 : -1)
        );
      }
      if (av < bv) return unitSortAsc ? -1 : 1;
      if (av > bv) return unitSortAsc ? 1 : -1;
      return 0;
    });
    return rows;
  }, [filteredRows, unitSortKey, unitSortAsc]);

  const handleApply = useCallback(() => {
    setAppliedUnit(unitDraft);
  }, [unitDraft]);

  const handleClear = useCallback(() => {
    setUnitDraft('');
    setAppliedUnit('');
  }, []);

  const handleChipClick = useCallback(
    (unit) => {
      const next = unitDraft === unit ? '' : unit;
      setUnitDraft(next);
      setAppliedUnit(next);
    },
    [unitDraft],
  );

  const handleSort = useCallback(
    (key) => {
      if (unitSortKey === key) {
        setUnitSortAsc((prev) => !prev);
      } else {
        setUnitSortKey(key);
        setUnitSortAsc(key === 'unit');
      }
    },
    [unitSortKey],
  );

  const handleExcelExport = useCallback(() => {
    const lines = [['Birim', 'Erkek', 'Kadın', 'Toplam']];
    filteredRows.forEach((row) => {
      lines.push([row.unit, row.male, row.female, rowTotal(row)]);
    });
    const csv = lines
      .map((cols) =>
        cols.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';'),
      )
      .join('\n');
    const blob = new Blob([`\uFEFF${csv}`], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'idari-personel-listesi.xlsx';
    a.click();
    URL.revokeObjectURL(url);
  }, [filteredRows]);

  const titleChartData = useMemo(
    () => ({
      labels: titleDistributionData.labels,
      datasets: [
        {
          label: 'Kişi Sayısı',
          data: titleDistributionData.values,
          backgroundColor: titleDistributionData.color,
          borderRadius: 4,
          maxBarThickness: 30,
        },
      ],
    }),
    [],
  );

  const titleChartOptions = useMemo(
    () => ({
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${ctx.raw.toLocaleString('tr-TR')} Personel`;
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
        },
        y: {
          grid: { display: false },
          ticks: { color: TEXT_COLOR },
        },
      },
    }),
    [],
  );

  const unitChartData = useMemo(
    () => ({
      labels: administrativeStaffUnits.map((r) => r.unit),
      datasets: [
        {
          label: 'Toplam Personel',
          data: administrativeStaffUnits.map((r) => rowTotal(r)),
          backgroundColor: palette.blue,
          borderRadius: 4,
          maxBarThickness: 25,
        },
      ],
    }),
    [],
  );

  const unitChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              return ` ${ctx.raw.toLocaleString('tr-TR')} Personel`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: TEXT_COLOR,
            maxRotation: 45,
            minRotation: 45,
            autoSkip: false,
            font: { size: 10 },
          },
        },
        y: {
          beginAtZero: true,
          grid: { color: GRID_COLOR },
          ticks: { color: TEXT_COLOR },
        },
      },
    }),
    [],
  );

  const genderPctF = useMemo(() => {
    const total = genderTotals.male + genderTotals.female;
    return total ? Math.round((genderTotals.female / total) * 100) : 0;
  }, []);

  const genderPctM = 100 - genderPctF;

  const genderChartData = useMemo(
    () => ({
      labels: [
        `Kadın Çalışan (%${genderPctF})`,
        `Erkek Çalışan (%${genderPctM})`,
      ],
      datasets: [
        {
          data: [genderTotals.female, genderTotals.male],
          backgroundColor: [palette.purple, palette.blue],
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [genderPctF, genderPctM],
  );

  const genderChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: TEXT_COLOR, padding: 12 },
        },
      },
    }),
    [],
  );

  const statusChartData = useMemo(
    () => ({
      labels: statusDistributionData.labels,
      datasets: [
        {
          data: statusDistributionData.values,
          backgroundColor: statusDistributionData.colors,
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [],
  );

  const statusChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: TEXT_COLOR, padding: 12 },
        },
      },
    }),
    [],
  );

  const selectedChip = appliedUnit || unitDraft;

  return (
    <div className="hr-module">
      <section className="kpi-grid">
        {administrativeKpis.map((kpi) => (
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

      <section
        className="idari-page-intro"
        aria-label="İdari Personel Kadro Özeti"
      >
        <h2>Kadro Özeti</h2>
        <p>
          Birimlere göre aktif kadro; erkek, kadın ve toplam kırılımı.
        </p>
      </section>

      <section className="charts-row grid-2" style={{ marginBottom: 24 }}>
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className={`${titleDistributionData.icon} icon-title`} />{' '}
                {titleDistributionData.title}
              </h3>
              <p>{titleDistributionData.subtitle}</p>
            </div>
          </div>
          <div
            className="chart-container"
            style={{ height: 300, position: 'relative' }}
          >
            <Bar data={titleChartData} options={titleChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className="fa-solid fa-building icon-title" /> Birime Göre
                Personel Sayısı Grafiği
              </h3>
              <p>İdari birimlerdeki personel sayıları</p>
            </div>
            <div
              className="chart-total-badge"
              title="Tüm birimlerin toplamı"
            >
              <span className="chart-total-label">Toplam Personel</span>
              <strong className="chart-total-value">
                {grandStaffTotal.toLocaleString('tr-TR')}
              </strong>
            </div>
          </div>
          <div
            className="chart-container"
            style={{ height: 300, position: 'relative' }}
          >
            <Bar data={unitChartData} options={unitChartOptions} />
          </div>
        </div>
      </section>

      <section className="charts-row grid-2" style={{ marginBottom: 32 }}>
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className="fa-solid fa-venus-mars icon-title" /> Cinsiyet
                Dağılım Grafiği
              </h3>
              <p>İdari kadro kadın ve erkek personel oranları</p>
            </div>
          </div>
          <div className="chart-container donut-container">
            <Doughnut data={genderChartData} options={genderChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className={`${statusDistributionData.icon} icon-title`} />{' '}
                {statusDistributionData.title}
              </h3>
              <p>{statusDistributionData.subtitle}</p>
            </div>
          </div>
          <div className="chart-container donut-container">
            <Doughnut data={statusChartData} options={statusChartOptions} />
          </div>
        </div>
      </section>

      <section
        className="section-card idari-list-card"
        aria-label="İdari birim personel tablosu"
      >
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-building-user icon-title" /> Birimlere
              Göre İdari Personel Listesi
            </h2>
            <p>
              Birimlerdeki kadın, erkek ve toplam personel sayılarını
              inceleyin.
            </p>
          </div>
          <button
            type="button"
            className="idari-excel-btn"
            title="Excel'e aktar"
            onClick={handleExcelExport}
          >
            <i className="fa-solid fa-file-excel" aria-hidden="true" />
            Excel&apos;e Aktar
          </button>
        </div>

        <div className="interactive-filter">
          <div className="filter-field">
            <label htmlFor="unitNameFilter">Birim Seçin</label>
            <select
              className="form-select"
              id="unitNameFilter"
              value={unitDraft}
              onChange={(e) => setUnitDraft(e.target.value)}
            >
              <option value="">Tüm birimler</option>
              {administrativeStaffUnits.map((row) => (
                <option key={row.unit} value={row.unit}>
                  {row.unit}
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
          {filteredRows.map((row) => {
            const t = rowTotal(row);
            const isActive = selectedChip === row.unit;
            return (
              <button
                type="button"
                key={row.unit}
                className={`dept-stat-card${isActive ? ' is-active' : ''}`}
                onClick={() => handleChipClick(row.unit)}
              >
                <span className="name">{row.unit}</span>
                <span className="count">{formatCount(t)}</span>
              </button>
            );
          })}
        </div>

        <div className="unit-table-wrap">
          <table className="unit-data-table">
            <thead>
              <tr>
                <th
                  data-sort="unit"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleSort('unit')}
                >
                  Birim
                </th>
                <th
                  className="num"
                  data-sort="male"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleSort('male')}
                >
                  Erkek
                </th>
                <th
                  className="num"
                  data-sort="female"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleSort('female')}
                >
                  Kadın
                </th>
                <th
                  className="num"
                  data-sort="total"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleSort('total')}
                >
                  Toplam
                </th>
                <th className="th-action">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {!sortedRows.length ? (
                <tr>
                  <td colSpan={5} className="unit-empty">
                    Arama kriterlerine uygun idari personel bulunamadı.
                  </td>
                </tr>
              ) : (
                sortedRows.map((row) => {
                  const t = rowTotal(row);
                  return (
                    <tr key={row.unit}>
                      <td className="unit-name">{row.unit}</td>
                      <td className="num">{formatCount(row.male)}</td>
                      <td className="num">{formatCount(row.female)}</td>
                      <td className="num">
                        <span className="total-badge">{formatCount(t)}</span>
                      </td>
                      <td className="unit-action-cell">
                        <button
                          type="button"
                          className="btn-unit-view"
                          title={`${row.unit} personellerini gör`}
                          aria-label={`${row.unit} personellerini gör`}
                          onClick={() => setUnitStaffModalUnit(row.unit)}
                        >
                          <i className="fa-solid fa-eye" aria-hidden="true" />{' '}
                          Personelleri Gör
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {unitStaffModalUnit ? (
        <HrUnitStaffModal
          key={unitStaffModalUnit}
          unit={unitStaffModalUnit}
          onClose={() => setUnitStaffModalUnit(null)}
          onViewProfile={setSelectedPerson}
        />
      ) : null}

      <HrProfileModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </div>
  );
}

export default AdministrativePersonnel;
