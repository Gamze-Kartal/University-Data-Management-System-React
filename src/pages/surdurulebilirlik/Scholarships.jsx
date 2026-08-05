import { useEffect, useMemo, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  BAR_COLORS,
  burslar,
  CAT_COLORS,
  filterScholarships,
  fmt,
  fmtCount,
  getCategoryMap,
  getCategoryStats,
  getKurumMap,
  getKurumOptions,
  getScholarshipKpis,
  KATEGORI_BADGE_CLASS,
  KATEGORI_ICONS,
  KATEGORI_KEYS,
  SUMMARY_FORECAST,
  SUMMARY_PAID,
} from '../../data/scholarshipsData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import './Scholarships.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

ChartJS.defaults.color = '#6b7280';
ChartJS.defaults.font.family = 'Helvetica, Arial, sans-serif';

const TEXT_COLOR = '#6b7280';
const GRID_COLOR = 'rgba(0, 0, 0, 0.06)';

const CAT_CARD_CONFIG = {
  'Yemek Bursu': { cardClass: 'cat-yemek', icoClass: 'cat-ico-yemek' },
  'Nakdi Burs': { cardClass: 'cat-nakdi', icoClass: 'cat-ico-nakdi' },
  'Yurt Bursu': { cardClass: 'cat-yurt', icoClass: 'cat-ico-yurt' },
};

function CategoryBadge({ kategori }) {
  const badgeClass = KATEGORI_BADGE_CLASS[kategori] ?? '';
  const icon = KATEGORI_ICONS[kategori];

  return (
    <span className={`kategori-badge ${badgeClass}`}>
      {icon ? <i className={`fa-solid ${icon}`} /> : null} {kategori}
    </span>
  );
}

function Scholarships() {
  const [draftName, setDraftName] = useState('');
  const [draftKurum, setDraftKurum] = useState('');
  const [draftKategori, setDraftKategori] = useState('');
  const [appliedFilters, setAppliedFilters] = useState({
    name: '',
    kurum: '',
    kategori: '',
  });
  const [selectedId, setSelectedId] = useState(null);

  const kpis = useMemo(() => getScholarshipKpis(), []);
  const catStats = useMemo(() => getCategoryStats(), []);
  const kurumMap = useMemo(() => getKurumMap(), []);
  const kurumOptions = useMemo(() => getKurumOptions(), []);
  const catMap = useMemo(() => getCategoryMap(), []);

  const kurumLabels = useMemo(() => Object.keys(kurumMap), [kurumMap]);
  const kurumCounts = useMemo(
    () => kurumLabels.map((k) => kurumMap[k].count),
    [kurumLabels, kurumMap],
  );

  const catLabels = useMemo(() => Object.keys(catMap), [catMap]);
  const catValues = useMemo(
    () => catLabels.map((k) => catMap[k]),
    [catLabels, catMap],
  );

  const filteredRows = useMemo(
    () => filterScholarships(burslar, appliedFilters),
    [appliedFilters],
  );

  const selectedScholarship = useMemo(
    () => burslar.find((b) => b.id === selectedId) ?? null,
    [selectedId],
  );

  const kurumChartData = useMemo(
    () => ({
      labels: kurumLabels,
      datasets: [
        {
          label: 'Burs Sayısı',
          data: kurumCounts,
          backgroundColor: BAR_COLORS.slice(0, kurumLabels.length),
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    }),
    [kurumLabels, kurumCounts],
  );

  const kurumChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            afterBody(ctx) {
              const kurum = kurumLabels[ctx[0].dataIndex];
              return `  Toplam: ${fmt(kurumMap[kurum].total)}`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: {
            color: TEXT_COLOR,
            maxRotation: 30,
            font: { size: 11 },
          },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: TEXT_COLOR,
            stepSize: 1,
            precision: 0,
          },
          grid: { color: GRID_COLOR },
        },
      },
    }),
    [kurumLabels, kurumMap],
  );

  const donutChartData = useMemo(
    () => ({
      labels: catLabels,
      datasets: [
        {
          data: catValues,
          backgroundColor: CAT_COLORS,
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [catLabels, catValues],
  );

  const donutChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              const pct = ((ctx.parsed / kpis.totalStudents) * 100).toFixed(1);
              return ` ${ctx.label}: ${ctx.parsed.toLocaleString('tr-TR')} öğrenci (%${pct})`;
            },
          },
        },
      },
    }),
    [kpis.totalStudents],
  );

  useEffect(() => {
    if (!selectedScholarship) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') setSelectedId(null);
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedScholarship]);

  function applyFilters() {
    setAppliedFilters({
      name: draftName.trim(),
      kurum: draftKurum,
      kategori: draftKategori,
    });
  }

  function clearFilters() {
    setDraftName('');
    setDraftKurum('');
    setDraftKategori('');
    setAppliedFilters({ name: '', kurum: '', kategori: '' });
  }

  function handleExport() {
    const rows = [
      [
        'Burs Adı',
        'Kategori',
        'Kurum',
        'Başlangıç',
        'Bitiş',
        'Öğrenci Sayısı',
        'Toplam Miktar (₺)',
      ],
      ...burslar.map((b) => [
        b.ad,
        b.kategori,
        b.kurum,
        b.baslangic,
        b.bitis,
        b.ogrenciSayisi,
        b.toplamMiktar,
      ]),
    ];
    const bom = '\uFEFF';
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'burs-listesi.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="scholarship-module">
      <section className="kpi-grid" aria-label="Burs istatistikleri">
        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Burs Alan Öğrenci</span>
            <div className="kpi-icon icon-indigo">
              <i className="fa-solid fa-user-graduate" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmtCount(kpis.totalStudents)}</h3>
            <div className="kpi-subtext">
              <span>Aktif burslu öğrenci sayısı</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Ödenen Burs Miktarı</span>
            <div className="kpi-icon icon-emerald">
              <i className="fa-solid fa-money-bill-wave" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.paidAmount)}</h3>
            <div className="kpi-subtext">
              <span>Bu yıl ödenen toplam tutar</span>
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Yıl Sonu Tahmini</span>
            <div className="kpi-icon icon-amber">
              <i className="fa-solid fa-calendar-check" />
            </div>
          </div>
          <div className="kpi-body">
            <h3 className="kpi-value">{fmt(kpis.yearEndAmount)}</h3>
            <div className="kpi-subtext">
              <span>Yıl sonuna kadar ödenecek tutar</span>
            </div>
          </div>
        </div>
      </section>

      <div className="cat-cards-row">
        {KATEGORI_KEYS.map((key) => {
          const stats = catStats[key];
          const config = CAT_CARD_CONFIG[key];
          const barClass =
            key === 'Yemek Bursu'
              ? 'bar-yemek'
              : key === 'Nakdi Burs'
                ? 'bar-nakdi'
                : 'bar-yurt';

          return (
            <div
              key={key}
              className={`cat-detail-card ${config.cardClass}`}
            >
              <div className="cat-card-head">
                <span className={`cat-card-ico ${config.icoClass}`}>
                  <i className={`fa-solid ${KATEGORI_ICONS[key]}`} />
                </span>
                <div>
                  <h3 className="cat-card-title">{key}</h3>
                  <p className="cat-card-sub">
                    {key === 'Yemek Bursu'
                      ? 'Günlük yemek desteği'
                      : key === 'Nakdi Burs'
                        ? 'Aylık nakit destek'
                        : 'Barınma desteği'}
                  </p>
                </div>
              </div>
              <div className="cat-card-divider" />
              <div className="cat-card-rows">
                <div className="cat-row">
                  <span>Faydalanan Öğrenci</span>
                  <strong>{fmtCount(stats.ogrenci)}</strong>
                </div>
                <div className="cat-row">
                  <span>Aylık Kişi Başı</span>
                  <strong>₺{fmtCount(stats.aylik)}</strong>
                </div>
                <div className="cat-row">
                  <span>Toplam Bütçe</span>
                  <strong>₺{fmtCount(stats.toplam)}</strong>
                </div>
              </div>
              <div className="cat-progress-wrap">
                <div className="cat-progress-label">
                  <span>Kullanım Oranı</span>
                  <span>{stats.oran}%</span>
                </div>
                <div className="cat-progress-track">
                  <div
                    className={`cat-progress-bar ${barClass}`}
                    style={{ width: `${stats.oran}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="summary-cards-row">
        <div className="summary-card summary-paid">
          <div className="summary-card-head">
            <span className="summary-ico">
              <i className="fa-solid fa-circle-check" />
            </span>
            <div>
              <h3 className="summary-title">Bu Yıl Ödenen Toplam Burs</h3>
              <p className="summary-sub">Eylül 2025 — Temmuz 2026 arası ödemeler</p>
            </div>
          </div>
          <p className="summary-big">{fmt(SUMMARY_PAID)}</p>
        </div>

        <div className="summary-card summary-forecast">
          <div className="summary-card-head">
            <span className="summary-ico">
              <i className="fa-solid fa-chart-line" />
            </span>
            <div>
              <h3 className="summary-title">Yıl Sonu Ödenmiş Olacak Burs</h3>
              <p className="summary-sub">Ağustos 2026 sonuna kadar tahmini toplam</p>
            </div>
          </div>
          <p className="summary-big">{fmt(SUMMARY_FORECAST)}</p>
        </div>
      </div>

      <div className="burs-charts-row">
        <section className="section-card burs-chart-card" aria-label="Burs ve kurum grafiği">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-bar icon-title" /> Burs Sayısı
                &amp; Kurum Dağılımı
              </h2>
              <p>Her kurumun sağladığı burs adedi karşılaştırması</p>
            </div>
          </div>
          <div className="burs-chart-wrap">
            <Bar data={kurumChartData} options={kurumChartOptions} />
          </div>
        </section>

        <section className="section-card burs-donut-card" aria-label="Kategori dağılımı">
          <div className="section-card-header">
            <div>
              <h2>
                <i className="fa-solid fa-chart-pie icon-title" /> Kategori
                Dağılımı
              </h2>
              <p>Burs türlerine göre öğrenci oranları</p>
            </div>
          </div>
          <div className="burs-donut-wrap">
            <Doughnut data={donutChartData} options={donutChartOptions} />
          </div>
          <div className="donut-legend">
            {catLabels.map((lbl, i) => {
              const pct = ((catValues[i] / kpis.totalStudents) * 100).toFixed(1);
              return (
                <div key={lbl} className="donut-legend-item">
                  <span
                    className="donut-legend-dot"
                    style={{ background: CAT_COLORS[i] }}
                  />
                  <span>
                    {lbl} — <strong>{fmtCount(catValues[i])}</strong> (%{pct})
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <section className="section-card burs-list-card" aria-label="Burs listesi">
        <div className="section-card-header">
          <div>
            <h2>
              <i className="fa-solid fa-table-list icon-title" /> Burs Listesi
            </h2>
            <p>Tüm burs programlarının detaylı listesi</p>
          </div>
          <button type="button" className="export-btn" onClick={handleExport}>
            <i className="fa-solid fa-file-excel" /> Excel&apos;e Aktar
          </button>
        </div>

        <div className="burs-filter-panel">
          <div className="filter-field">
            <label htmlFor="filterBursName">Burs Adı</label>
            <input
              className="form-control"
              type="search"
              id="filterBursName"
              placeholder="Burs adı ara"
              autoComplete="off"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  applyFilters();
                }
              }}
            />
          </div>
          <div className="filter-field">
            <label htmlFor="filterKurum">Kurum</label>
            <select
              className="form-control"
              id="filterKurum"
              value={draftKurum}
              onChange={(e) => setDraftKurum(e.target.value)}
            >
              <option value="">Tüm kurumlar</option>
              {kurumOptions.map((kurum) => (
                <option key={kurum} value={kurum}>
                  {kurum}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="filterKategori">Kategori</label>
            <select
              className="form-control"
              id="filterKategori"
              value={draftKategori}
              onChange={(e) => setDraftKategori(e.target.value)}
            >
              <option value="">Tüm kategoriler</option>
              <option value="Yemek Bursu">Yemek Bursu</option>
              <option value="Nakdi Burs">Nakdi Burs</option>
              <option value="Yurt Bursu">Yurt Bursu</option>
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

        <div className="burs-table-wrap">
          <table className="burs-table">
            <thead>
              <tr>
                <th className="col-name">Burs Adı</th>
                <th className="col-kategori">Kategori</th>
                <th className="col-kurum">Kurum</th>
                <th className="col-start">Başlangıç Tarihi</th>
                <th className="col-end">Bitiş Tarihi</th>
                <th className="col-ogrenci">Burslu Öğrenci</th>
                <th className="col-toplam">Toplam Miktar</th>
                <th className="col-action">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="burs-empty-row">
                    Kayıt bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredRows.map((b) => (
                  <tr key={b.id}>
                    <td className="col-name">{b.ad}</td>
                    <td className="col-kategori">
                      <CategoryBadge kategori={b.kategori} />
                    </td>
                    <td className="col-kurum">{b.kurum}</td>
                    <td className="col-start">{b.baslangic}</td>
                    <td className="col-end">{b.bitis}</td>
                    <td className="col-ogrenci">{fmtCount(b.ogrenciSayisi)}</td>
                    <td className="col-toplam">{fmt(b.toplamMiktar)}</td>
                    <td className="col-action">
                      <button
                        type="button"
                        className="detail-btn"
                        onClick={() => setSelectedId(b.id)}
                      >
                        Detay
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div
        className={`burs-detail-modal${selectedScholarship ? ' is-open' : ''}`}
        aria-hidden={selectedScholarship ? 'false' : 'true'}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedId(null);
        }}
      >
        {selectedScholarship ? (
          <div
            className="burs-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bursModalTitle"
          >
            <div className="burs-modal-header">
              <div className="burs-modal-heading">
                <span className="burs-modal-ico" aria-hidden="true">
                  <i className="fa-solid fa-hand-holding-dollar" />
                </span>
                <div>
                  <h3 id="bursModalTitle">{selectedScholarship.ad}</h3>
                  <div className="burs-modal-meta">
                    <p>{selectedScholarship.kurum}</p>
                    <CategoryBadge kategori={selectedScholarship.kategori} />
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="burs-modal-close"
                aria-label="Kapat"
                onClick={() => setSelectedId(null)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="burs-modal-body">
              <div className="burs-modal-info">
                <div className="detail-box">
                  <span className="label">Burs Kodu</span>
                  <span className="value">{selectedScholarship.id}</span>
                </div>
                <div className="detail-box">
                  <span className="label">Burslu Öğrenci</span>
                  <span className="value">
                    {fmtCount(selectedScholarship.ogrenciSayisi)} kişi
                  </span>
                </div>
                <div className="detail-box">
                  <span className="label">Başlangıç</span>
                  <span className="value">{selectedScholarship.baslangic}</span>
                </div>
                <div className="detail-box">
                  <span className="label">Bitiş</span>
                  <span className="value">{selectedScholarship.bitis}</span>
                </div>
                <div className="detail-box">
                  <span className="label">Aylık Kişi Başı</span>
                  <span className="value">
                    {fmtCount(selectedScholarship.aylikMiktar)} ₺
                  </span>
                </div>
                <div className="detail-box detail-box--accent">
                  <span className="label">Toplam Burs Miktarı</span>
                  <span className="value">
                    {fmt(selectedScholarship.toplamMiktar)}
                  </span>
                </div>
                <div className="detail-box detail-box--text detail-box--full">
                  <span className="label">Açıklama</span>
                  <span className="value">{selectedScholarship.aciklama}</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default Scholarships;
