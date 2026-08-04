import { useCallback, useMemo, useState } from 'react';
import RegionDistributionDonut from '../../components/charts/RegionDistributionDonut';
import TurkeyProvinceMap from '../../components/maps/TurkeyProvinceMap';
import {
  BOLGE_DATA,
  BOLGE_TOTAL,
  IL_DATA,
  IL_NAMES,
  IL_TOTAL,
  MAP_TIER_FILTERS,
} from '../../data/turkeyMapData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../../styles/student-widgets.css';
import '../../styles/student-dashboard-sections.css';
import './StudentModule.css';

function pct(val, total) {
  return ((val / total) * 100).toFixed(1);
}

function StudentTurkeyMap() {
  const [mapTab, setMapTab] = useState('il');
  const [activeTier, setActiveTier] = useState('all');
  const [activeIlPlate, setActiveIlPlate] = useState(null);
  const [activeBolgeId, setActiveBolgeId] = useState(null);
  const [sideTip, setSideTip] = useState(null);
  const [center, setCenter] = useState({
    name: 'Marmara',
    pct: `%${pct(BOLGE_DATA[0].value, BOLGE_TOTAL)}`,
  });

  const topIlRows = useMemo(() => {
    const rows = Object.keys(IL_DATA).map((plate) => ({
      plate,
      name: IL_NAMES[plate] || plate,
      count: IL_DATA[plate].count,
    }));
    rows.sort((a, b) => b.count - a.count);
    const top = rows.slice(0, 10);
    const maxCount = top.length ? top[0].count : 1;
    return top.map((row) => {
      const oran = IL_TOTAL ? (row.count / IL_TOTAL) * 100 : 0;
      const barPct = maxCount ? Math.round((row.count / maxCount) * 100) : 0;
      const femaleRatio = 0.47 + ((parseInt(row.plate, 10) % 7) * 0.01);
      const kadin = Math.round(row.count * femaleRatio);
      const erkek = row.count - kadin;
      return { ...row, oran, barPct, kadin, erkek };
    });
  }, []);

  const bolgeRows = useMemo(() => {
    const rows = BOLGE_DATA.slice().sort((a, b) => b.value - a.value);
    const maxCount = rows.length ? rows[0].value : 1;
    return {
      topRegion: rows[0]?.name || '—',
      rows: rows.map((row, idx) => {
        const pay = BOLGE_TOTAL ? (row.value / BOLGE_TOTAL) * 100 : 0;
        const barPct = maxCount ? Math.round((row.value / maxCount) * 100) : 0;
        return { ...row, idx, pay, barPct };
      }),
    };
  }, []);

  const highlightBolge = useCallback((bolge) => {
    if (!bolge) return;
    setActiveBolgeId(bolge.id);
    setCenter({
      name: bolge.name,
      pct: `%${pct(bolge.value, BOLGE_TOTAL)}`,
    });
  }, []);

  return (
    <div className="student-module">
      <section className="view-panel" data-panel="dagilim">
        <div className="map-tabs" role="tablist" aria-label="Harita görünümü">
          <button
            type="button"
            className={`map-tab${mapTab === 'il' ? ' is-active' : ''}`}
            data-map-tab="il"
            role="tab"
            aria-selected={mapTab === 'il'}
            onClick={() => setMapTab('il')}
          >
            İL BAZINDA ÖĞRENCİ DAĞILIMI
          </button>
          <button
            type="button"
            className={`map-tab${mapTab === 'bolge' ? ' is-active' : ''}`}
            data-map-tab="bolge"
            role="tab"
            aria-selected={mapTab === 'bolge'}
            onClick={() => setMapTab('bolge')}
          >
            BÖLGE BAZINDA ÖĞRENCİ DAĞILIMI
          </button>
        </div>

        <div
          className={`map-view${mapTab === 'il' ? ' is-visible' : ''}`}
          data-map-view="il"
          role="tabpanel"
        >
          <div className="map-layout">
            <div className="map-box card" id="ilMapBox">
              {mapTab === 'il' ? (
                <TurkeyProvinceMap
                  mode="il"
                  activeTier={activeTier}
                  activeIlPlate={activeIlPlate}
                  onProvinceClick={({ plate, ilAdi, info }) => {
                    setActiveIlPlate(plate);
                    setSideTip({
                      title: ilAdi,
                      text: `${info.count.toLocaleString('tr-TR')} öğrenci · %${pct(info.count, IL_TOTAL)}`,
                    });
                  }}
                />
              ) : null}
            </div>
            <aside className="map-side card">
              <h3 className="map-side-title">Öğrenci Dağılımı</h3>
              <div className="map-filter-list">
                {MAP_TIER_FILTERS.map((f) => (
                  <button
                    key={f.tier}
                    type="button"
                    className={`map-filter-btn${activeTier === f.tier ? ' is-active' : ''}`}
                    data-tier={f.tier}
                    onClick={() => {
                      setActiveTier(f.tier);
                      setActiveIlPlate(null);
                      setSideTip(null);
                    }}
                  >
                    <span className={`map-pin ${f.pin}`} />
                    <span>{f.label}</span>
                  </button>
                ))}
              </div>
              <div
                className="map-tooltip-box"
                style={{ display: sideTip ? 'block' : 'none' }}
              >
                {sideTip ? (
                  <>
                    <strong>{sideTip.title}</strong>
                    <br />
                    {sideTip.text}
                  </>
                ) : null}
              </div>
            </aside>
          </div>

          <div className="card il-top-table-card">
            <div className="il-top-table-header">
              <div>
                <h2 className="il-top-table-heading">
                  <span className="il-top-table-ico" aria-hidden="true">
                    <i className="fa-solid fa-table-cells" />
                  </span>{' '}
                  En Çok Öğrenci Gönderen İlk 10 İl
                </h2>
                <p className="il-top-table-sub">
                  Öğrencilerin geldiği illere göre sıralama
                </p>
              </div>
            </div>
            <div className="il-top-table-wrap">
              <table className="il-top-table">
                <thead>
                  <tr>
                    <th>İl</th>
                    <th>Öğrenci Sayısı</th>
                    <th>Kadın Öğrenci</th>
                    <th>Erkek Öğrenci</th>
                    <th>Öğrenci Dağılımı</th>
                  </tr>
                </thead>
                <tbody>
                  {topIlRows.map((row) => (
                    <tr key={row.plate}>
                      <td>
                        <strong>{row.name}</strong>
                      </td>
                      <td className="il-top-num">
                        {Number(row.count).toLocaleString('tr-TR')}
                      </td>
                      <td className="il-top-num">
                        {Number(row.kadin).toLocaleString('tr-TR')}
                      </td>
                      <td className="il-top-num">
                        {Number(row.erkek).toLocaleString('tr-TR')}
                      </td>
                      <td className="il-top-oran">
                        <div className="il-oran-wrap">
                          <div className="il-oran-track">
                            <div
                              className="il-oran-bar"
                              style={{ width: `${row.barPct}%` }}
                            />
                          </div>
                          <span className="il-oran-label">
                            %{row.oran.toFixed(2)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div
          className={`map-view${mapTab === 'bolge' ? ' is-visible' : ''}`}
          data-map-view="bolge"
          role="tabpanel"
        >
          <div className="map-layout">
            <div className="map-box card" id="bolgeMapBox">
              {mapTab === 'bolge' ? (
                <TurkeyProvinceMap
                  mode="bolge"
                  activeBolgeId={activeBolgeId}
                  onProvinceClick={({ bolge }) => highlightBolge(bolge)}
                  onProvinceHover={({ bolge }) => {
                    if (!bolge) return;
                    setCenter({
                      name: bolge.name,
                      pct: `%${pct(bolge.value, BOLGE_TOTAL)}`,
                    });
                  }}
                />
              ) : null}
            </div>
            <aside className="map-side card map-side--donut">
              <h3 className="map-side-title map-side-title--accent">
                Bölgelere Göre Öğrenci
                <br />
                Dağılımı Yüzdesi
              </h3>
              <div className="map-donut-wrap">
                <RegionDistributionDonut
                  centerName={center.name}
                  centerPct={center.pct}
                  activeBolgeId={activeBolgeId}
                  onHover={(bolge) =>
                    setCenter({
                      name: bolge.name,
                      pct: `%${pct(bolge.value, BOLGE_TOTAL)}`,
                    })
                  }
                  onClick={(bolge) => highlightBolge(bolge)}
                />
              </div>
            </aside>
          </div>

          <div className="card il-top-table-card bolge-table-card">
            <div className="il-top-table-header">
              <div>
                <h2 className="il-top-table-heading">
                  <span className="il-top-table-ico" aria-hidden="true">
                    <i className="fa-solid fa-table-cells" />
                  </span>{' '}
                  Bölge Bazında Öğrenci Dağılımı
                </h2>
                <p className="il-top-table-sub">
                  Bölgelere göre öğrenci sayıları ve toplam içindeki pay
                </p>
              </div>
            </div>
            <div className="bolge-table-summary" aria-label="Bölge özeti">
              <div className="bolge-summary-item">
                <span className="bolge-summary-label">Toplam Bölge</span>
                <strong>7</strong>
              </div>
              <div className="bolge-summary-item">
                <span className="bolge-summary-label">Toplam Öğrenci</span>
                <strong>{Number(BOLGE_TOTAL).toLocaleString('tr-TR')}</strong>
              </div>
              <div className="bolge-summary-item">
                <span className="bolge-summary-label">
                  En Fazla Öğrenci Gönderen Bölge
                </span>
                <strong>{bolgeRows.topRegion}</strong>
              </div>
            </div>
            <div className="il-top-table-wrap">
              <table className="il-top-table bolge-region-table">
                <thead>
                  <tr>
                    <th>Sıra</th>
                    <th>Bölge</th>
                    <th>Öğrenci Sayısı</th>
                    <th>Toplam Öğrenci İçindeki Pay (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {bolgeRows.rows.map((row) => (
                    <tr key={row.id}>
                      <td className="il-top-num bolge-rank">{row.idx + 1}</td>
                      <td>
                        <strong>{row.name}</strong>
                      </td>
                      <td className="il-top-num">
                        {Number(row.value).toLocaleString('tr-TR')}
                      </td>
                      <td className="il-top-oran">
                        <div className="il-oran-wrap">
                          <div className="il-oran-track">
                            <div
                              className="il-oran-bar"
                              style={{ width: `${row.barPct}%` }}
                            />
                          </div>
                          <span className="il-oran-label">
                            %{row.pay.toFixed(2)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentTurkeyMap;
