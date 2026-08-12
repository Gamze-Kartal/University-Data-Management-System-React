import { useCallback, useEffect, useMemo, useState } from 'react';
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
  formatCount,
  palette,
} from '../../data/humanResourcesData';
import {
  getAdministrativeStaffSummary,
  getAdministrativeStaffUnits,
  getAdministrativeStaffCharts,
  exportAdministrativeStaff,
} from '../../services/administrativeStaffApi';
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

const KPI_META = [
  {
    key: 'totalAdministrativeStaffCount',
    title: 'Toplam İdari Personel',
    icon: 'fa-solid fa-users-gear',
    iconClass: 'icon-indigo',
    sub: 'Toplam idari personel sayısı',
  },
  {
    key: 'activeStaffCount',
    title: 'Aktif Personel',
    icon: 'fa-solid fa-user-check',
    iconClass: 'icon-emerald',
    sub: 'Aktif çalışan personel',
  },
  {
    key: 'passiveStaffCount',
    title: 'Pasif Personel',
    icon: 'fa-solid fa-user-clock',
    iconClass: 'icon-amber',
    sub: 'Pasif personel sayısı',
  },
  {
    key: 'newStaffCountThisYear',
    title: 'Bu Yıl Yeni Personel',
    icon: 'fa-solid fa-user-plus',
    iconClass: 'icon-cyan',
    sub: 'Bu yıl eklenen personel',
  },
  {
    key: 'staffOccupancyRate',
    title: 'Kadro Doluluk Oranı',
    icon: 'fa-solid fa-chart-pie',
    iconClass: 'icon-purple',
    sub: 'Mevcut kadro doluluk oranı',
    suffix: '%',
  },
  {
    key: 'vacantPositionCount',
    title: 'Boş Kadro',
    icon: 'fa-solid fa-chair',
    iconClass: 'icon-coral',
    sub: 'Boş kadro sayısı',
  },
];

function AdministrativePersonnel() {
  const [summaryData, setSummaryData] = useState(null);
  const [unitsData, setUnitsData] = useState(null);
  const [chartsData, setChartsData] = useState(null);

  const [unitDraft, setUnitDraft] = useState('');
  const [appliedUnit, setAppliedUnit] = useState('');
  const [unitSortKey, setUnitSortKey] = useState('unit');
  const [unitSortAsc, setUnitSortAsc] = useState(true);
  const [unitStaffModalUnit, setUnitStaffModalUnit] = useState(null);
  const [selectedPerson, setSelectedPerson] = useState(null);

  useEffect(() => {
    const fetchAdministrativeStaffData = async () => {
      try {
        const [summary, units, charts] = await Promise.all([
          getAdministrativeStaffSummary(),
          getAdministrativeStaffUnits(),
          getAdministrativeStaffCharts(),
        ]);

        setSummaryData(summary);
        setUnitsData(units);
        setChartsData(charts);

        console.log('İdari personel summary API cevabı:', summary);
        console.log('İdari personel units API cevabı:', units);
        console.log('İdari personel charts API cevabı:', charts);
      } catch (error) {
        console.error('İdari personel API hatası:', error);
      }
    };

    fetchAdministrativeStaffData();
  }, []);

  const administrativeKpis = useMemo(
    () =>
      KPI_META.map((item) => {
        const rawValue = summaryData?.[item.key] ?? 0;
        const value =
          item.suffix === '%'
            ? `%${Number(rawValue).toLocaleString('tr-TR')}`
            : Number(rawValue).toLocaleString('tr-TR');

        return {
          id: item.key,
          title: item.title,
          value,
          icon: item.icon,
          iconClass: item.iconClass,
          sub: item.sub,
        };
      }),
    [summaryData],
  );

  const administrativeStaffUnits = useMemo(
    () =>
      (unitsData?.table ?? []).map((row) => ({
        unitId: row.unitId,
        unit: row.unitName,
        male: row.maleStaffCount ?? 0,
        female: row.femaleStaffCount ?? 0,
        total: row.totalStaffCount ?? 0,
      })),
    [unitsData],
  );

  const unitCards = useMemo(
    () =>
      (unitsData?.unitCards ?? []).map((row) => ({
        unitId: row.unitId,
        unit: row.unitName,
        total: row.totalStaffCount ?? 0,
      })),
    [unitsData],
  );

  const filteredRows = useMemo(
    () =>
      administrativeStaffUnits.filter((row) => {
        if (appliedUnit && row.unit !== appliedUnit) return false;
        return true;
      }),
    [administrativeStaffUnits, appliedUnit],
  );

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
              : a.total;

      const bv =
        unitSortKey === 'unit'
          ? b.unit
          : unitSortKey === 'male'
            ? b.male
            : unitSortKey === 'female'
              ? b.female
              : b.total;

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

  const handleExcelExport = useCallback(async () => {
    try {
      const response = await exportAdministrativeStaff();

      const contentDisposition = response.headers?.['content-disposition'];
      const fileNameMatch = contentDisposition?.match(/filename="?([^"]+)"?/i);
      const fileName = fileNameMatch?.[1] || 'idari-personel-listesi.xlsx';

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('İdari personel Excel indirme hatası:', error);
    }
  }, []);

  const titleDistribution = chartsData?.titleDistribution ?? [];

  const titleChartData = useMemo(
    () => ({
      labels: titleDistribution.map((item) => item.title),
      datasets: [
        {
          label: 'Kişi Sayısı',
          data: titleDistribution.map((item) => item.staffCount),
          backgroundColor: palette.indigo ?? palette.blue,
          borderRadius: 4,
          maxBarThickness: 30,
        },
      ],
    }),
    [titleDistribution],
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

  const staffCountByUnit = chartsData?.staffCountByUnit ?? [];

  const unitChartData = useMemo(
    () => ({
      labels: staffCountByUnit.map((item) => item.unitName),
      datasets: [
        {
          label: 'Toplam Personel',
          data: staffCountByUnit.map((item) => item.staffCount),
          backgroundColor: palette.blue,
          borderRadius: 4,
          maxBarThickness: 25,
        },
      ],
    }),
    [staffCountByUnit],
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

  const genderDistribution = chartsData?.genderDistribution ?? [];
  const femaleGender = genderDistribution.find((item) => item.gender === 'Kadın');
  const maleGender = genderDistribution.find((item) => item.gender === 'Erkek');

  const genderPctF = femaleGender?.ratio ?? 0;
  const genderPctM = maleGender?.ratio ?? 0;

  const genderChartData = useMemo(
    () => ({
      labels: [
        `Kadın Çalışan (%${Number(genderPctF).toLocaleString('tr-TR')})`,
        `Erkek Çalışan (%${Number(genderPctM).toLocaleString('tr-TR')})`,
      ],
      datasets: [
        {
          data: [
            femaleGender?.staffCount ?? 0,
            maleGender?.staffCount ?? 0,
          ],
          backgroundColor: [palette.purple, palette.blue],
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [femaleGender, maleGender, genderPctF, genderPctM],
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

  const statusDistribution = chartsData?.statusDistribution ?? [];

  const statusChartData = useMemo(
    () => ({
      labels: statusDistribution.map(
        (item) =>
          `${item.status} (%${Number(item.ratio).toLocaleString('tr-TR')})`,
      ),
      datasets: [
        {
          data: statusDistribution.map((item) => item.staffCount),
          backgroundColor: statusDistribution.map((item) =>
            item.status === 'Aktif' ? '#2dce89' : '#f5365c',
          ),
          borderWidth: 3,
          borderColor: '#ffffff',
        },
      ],
    }),
    [statusDistribution],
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

  const grandStaffTotal =
    summaryData?.totalAdministrativeStaffCount ??
    administrativeStaffUnits.reduce((sum, row) => sum + row.total, 0);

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
        <p>Birimlere göre aktif kadro; erkek, kadın ve toplam kırılımı.</p>
      </section>

      <section className="charts-row grid-2" style={{ marginBottom: 24 }}>
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3>
                <i className="fa-solid fa-id-badge icon-title" /> Unvan Dağılımı
              </h3>
              <p>İdari personelin unvanlara göre dağılımı</p>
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

            <div className="chart-total-badge" title="Tüm birimlerin toplamı">
              <span className="chart-total-label">Toplam Personel</span>
              <strong className="chart-total-value">
                {Number(grandStaffTotal).toLocaleString('tr-TR')}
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
                <i className="fa-solid fa-circle-check icon-title" /> Personel
                Durum Dağılımı
              </h3>
              <p>Aktif ve pasif idari personel dağılımı</p>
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
              Birimlerdeki kadın, erkek ve toplam personel sayılarını inceleyin.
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
                <option key={row.unitId ?? row.unit} value={row.unit}>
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
          {unitCards.map((row) => {
            const isActive = selectedChip === row.unit;

            return (
              <button
                type="button"
                key={row.unitId ?? row.unit}
                className={`dept-stat-card${isActive ? ' is-active' : ''}`}
                onClick={() => handleChipClick(row.unit)}
                aria-pressed={isActive}
              >
                <span className="name">{row.unit}</span>
                <span className="count">{formatCount(row.total)}</span>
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
                sortedRows.map((row) => (
                  <tr key={row.unitId ?? row.unit}>
                    <td className="unit-name">{row.unit}</td>
                    <td className="num">{formatCount(row.male)}</td>
                    <td className="num">{formatCount(row.female)}</td>
                    <td className="num">
                      <span className="total-badge">
                        {formatCount(row.total)}
                      </span>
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
                ))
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