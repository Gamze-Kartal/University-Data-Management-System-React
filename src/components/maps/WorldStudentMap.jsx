import { useCallback, useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';

const DATA_URL = '/data/uluslararasi-ulkeler.json';
const TOPO_URLS = [
  '/maps/world-countries-110m.json',
  'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json',
];
const MAP_HEIGHT = 470;
const ZOOM_MIN = 1;
const ZOOM_MAX = 8;
const DEFAULT_SCALE = ['#EEF2FF', '#D6E4FF', '#93C5FD', '#6366F1', '#4338CA'];
const DEFAULT_EMPTY = '#EEF2F7';
const DEFAULT_HOST = {
  iso2: 'TR',
  isoNum: '792',
  name: 'Türkiye',
  flag: '🇹🇷',
  note: 'Uluslararası öğrencilerin eğitim aldığı ülke',
};

function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

function normalizeIso(id) {
  if (id == null) return '';
  return String(id).padStart(3, '0');
}

function darkenHex(hex, amount) {
  if (!hex || hex.charAt(0) !== '#' || hex.length < 7) return hex;
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, ((n >> 16) & 255) - amount);
  const g = Math.max(0, ((n >> 8) & 255) - amount);
  const b = Math.max(0, (n & 255) - amount);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function pctLabel(count, total) {
  if (!total) return 'Toplamın %0';
  const p = ((count / total) * 100).toFixed(1).replace('.', ',');
  return `Toplamın %${p}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status} · ${url}`);
  return res.json();
}

async function fetchJsonWithRetry(url, retries = 2) {
  try {
    return await fetchJson(url);
  } catch (err) {
    if (retries > 0) {
      await new Promise((resolve) => setTimeout(resolve, 180));
      return fetchJsonWithRetry(url, retries - 1);
    }
    throw err;
  }
}

async function fetchFirstJson(urls) {
  let lastError = new Error('no url');
  for (const url of urls) {
    try {
      return await fetchJsonWithRetry(url, 1);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

function buildIndex(payload) {
  const countryByIso = Object.create(null);
  const colorScale = payload?.scale || DEFAULT_SCALE;
  const emptyColor = payload?.emptyColor || DEFAULT_EMPTY;
  const hostCountry = { ...DEFAULT_HOST, ...(payload?.hostCountry || {}) };
  const list = payload?.countries || [];
  const totalStudents =
    payload?.total ||
    list.reduce((s, c) => s + (c.count || 0), 0);
  let maxCount = 1;
  list.forEach((c) => {
    countryByIso[normalizeIso(c.isoNum)] = c;
    if (c.count > maxCount) maxCount = c.count;
  });

  let topCountry = null;
  list.forEach((c) => {
    if (!topCountry || c.count > topCountry.count) topCountry = c;
  });

  return {
    countryByIso,
    colorScale,
    emptyColor,
    hostCountry,
    totalStudents,
    maxCount,
    stats: {
      countryCount: list.length,
      totalStudents,
      topCountry,
    },
  };
}

function colorForCount(count, maxCount, colorScale, emptyColor) {
  if (!count || count <= 0) return emptyColor;
  const t = count / maxCount;
  if (t >= 0.8) return colorScale[4];
  if (t >= 0.55) return colorScale[3];
  if (t >= 0.3) return colorScale[2];
  if (t >= 0.12) return colorScale[1];
  return colorScale[0];
}

function WorldStudentMap({ mapData }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const zoomBehaviorRef = useRef(null);
  const zoomTransformRef = useRef(d3.zoomIdentity);
  const resizeObserverRef = useRef(null);
  const lastWidthRef = useRef(0);
  const mapDataRef = useRef(null);
  const topoRef = useRef(null);

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [colorScale, setColorScale] = useState(DEFAULT_SCALE);
  const [stats, setStats] = useState(null);
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    mode: null,
    country: null,
    host: null,
    totalStudents: 0,
  });

  const hideTooltip = useCallback(() => {
    setTooltip((t) => ({ ...t, visible: false, mode: null }));
  }, []);

  const moveTooltip = useCallback((evt) => {
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    let x = evt.clientX - rect.left + 14;
    let y = evt.clientY - rect.top + 14;
    const tipW = 170;
    const tipH = 88;
    if (x + tipW > rect.width - 8) x = evt.clientX - rect.left - tipW - 10;
    if (y + tipH > rect.height - 8) y = evt.clientY - rect.top - tipH - 10;
    setTooltip((t) => ({
      ...t,
      x: Math.max(8, x),
      y: Math.max(8, y),
    }));
  }, []);

  const renderMap = useCallback(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const topo = topoRef.current;
    const mapData = mapDataRef.current;
    if (!root || !canvas || !topo || !mapData) return;

    const {
      countryByIso,
      colorScale: scale,
      emptyColor,
      hostCountry,
      totalStudents,
      maxCount,
      stats: mapStats,
    } = mapData;

    setColorScale(scale);
    setStats(mapStats);

    const width = Math.max(canvas.clientWidth || root.clientWidth || 640, 280);
    const height = width < 720 ? 360 : MAP_HEIGHT;
    root.style.height = `${height}px`;
    lastWidthRef.current = root.clientWidth || width;

    d3.select(canvas).selectAll('*').remove();

    const svg = d3
      .select(canvas)
      .append('svg')
      .attr('class', 'world-map-svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', height)
      .attr('preserveAspectRatio', 'xMidYMid meet')
      .attr('role', 'img')
      .attr('aria-label', 'Ülkelere göre uluslararası öğrenci yoğunluğu');

    const countries = topojson.feature(topo, topo.objects.countries);
    const projection = d3
      .geoEqualEarth()
      .fitExtent(
        [
          [16, 18],
          [width - 16, height - 22],
        ],
        countries
      );
    const path = d3.geoPath(projection);

    const isHost = (d) =>
      normalizeIso(d?.id) === normalizeIso(hostCountry.isoNum);

    const g = svg.append('g').attr('class', 'world-map-layer');
    if (zoomTransformRef.current) {
      g.attr('transform', zoomTransformRef.current.toString());
    }

    const paths = g
      .selectAll('path.world-country')
      .data(countries.features)
      .join('path')
      .attr('class', (d) => {
        const classes = ['world-country'];
        if (isHost(d)) classes.push('is-host');
        const c = countryByIso[normalizeIso(d.id)];
        if (c?.count) classes.push('has-data');
        return classes.join(' ');
      })
      .attr('d', path)
      .attr('fill', (d) => {
        if (isHost(d)) return '#FEF3C7';
        const c = countryByIso[normalizeIso(d.id)];
        return colorForCount(c?.count, maxCount, scale, emptyColor);
      })
      .attr('data-base-fill', (d) => {
        if (isHost(d)) return '#FEF3C7';
        const c = countryByIso[normalizeIso(d.id)];
        return colorForCount(c?.count, maxCount, scale, emptyColor);
      })
      .attr('stroke', (d) => (isHost(d) ? '#0D9488' : '#94A3B8'))
      .attr('stroke-width', (d) => (isHost(d) ? 1.65 : 0.55))
      .on('mouseenter', function onEnter(evt, d) {
        const sel = d3.select(this);
        sel.classed('is-hover', true).raise();
        if (isHost(d)) {
          setTooltip({
            visible: true,
            x: 0,
            y: 0,
            mode: 'host',
            host: hostCountry,
            country: null,
            totalStudents,
          });
          moveTooltip(evt);
          return;
        }
        const c = countryByIso[normalizeIso(d.id)];
        if (!c?.count) {
          hideTooltip();
          return;
        }
        const base = sel.attr('data-base-fill');
        sel.attr('fill', darkenHex(base, 28));
        setTooltip({
          visible: true,
          x: 0,
          y: 0,
          mode: 'country',
          country: c,
          host: null,
          totalStudents,
        });
        moveTooltip(evt);
      })
      .on('mousemove', (evt, d) => {
        if (isHost(d)) {
          moveTooltip(evt);
          return;
        }
        const c = countryByIso[normalizeIso(d.id)];
        if (c?.count) moveTooltip(evt);
      })
      .on('mouseleave', function onLeave(_evt, d) {
        const sel = d3.select(this);
        sel.classed('is-hover', false);
        if (!isHost(d)) sel.attr('fill', sel.attr('data-base-fill'));
        g.selectAll('path.is-host').raise();
        hideTooltip();
      });

    paths.filter((d) => isHost(d)).raise();

    const applyZoom = (event) => {
      zoomTransformRef.current = event.transform;
      const layer = canvas.querySelector('.world-map-layer');
      if (layer) layer.setAttribute('transform', event.transform.toString());
    };

    const resetZoom = () => {
      if (!zoomBehaviorRef.current) return;
      svg
        .transition()
        .duration(350)
        .call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
    };

    zoomBehaviorRef.current = d3
      .zoom()
      .scaleExtent([ZOOM_MIN, ZOOM_MAX])
      .extent([
        [0, 0],
        [width, height],
      ])
      .translateExtent([
        [-width * 0.4, -height * 0.4],
        [width * 1.4, height * 1.4],
      ])
      .filter((event) => {
        if (event.type === 'wheel') return true;
        return !event.ctrlKey && event.button === 0;
      })
      .on('zoom', applyZoom);

    svg
      .call(zoomBehaviorRef.current)
      .on('dblclick.zoom', null)
      .on('dblclick', resetZoom);

    if (zoomTransformRef.current && zoomTransformRef.current.k !== 1) {
      svg.call(zoomBehaviorRef.current.transform, zoomTransformRef.current);
    } else {
      zoomTransformRef.current = d3.zoomIdentity;
    }
  }, [hideTooltip, moveTooltip]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [payload, topo] = await Promise.all([
          fetchJsonWithRetry(DATA_URL, 2),
          fetchFirstJson(TOPO_URLS),
        ]);
        if (cancelled) return;

        // API'den gelen veriyi haritanın bayrak/koordinat sistemiyle birleştiriyoruz
        if (mapData && mapData.countries) {
          payload.total = mapData.totalStudentCount;
          if (payload.countries) {
            payload.countries.forEach(localCountry => {
              // Haritadaki ülke adıyla API'deki ülke adını eşleştir
              const apiCountry = mapData.countries.find(
                c => c.countryName === localCountry.name
              );
              // Eğer API'de o ülke varsa sayısını güncelle, yoksa 0 yap
              localCountry.count = apiCountry ? apiCountry.studentCount : 0;
            });
          }
        }

        mapDataRef.current = buildIndex(payload);
        topoRef.current = topo;
        renderMap();
      } catch (err) {
        if (cancelled) return;
        console.error('Uluslararası harita yüklenemedi:', err);
        const msg = err?.message ? String(err.message) : '';
        if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
          setError('Dünya haritası verisi yüklenemedi. Sayfayı Ctrl+F5 ile yenileyin.');
        } else if (msg) {
          setError(`Dünya haritası yüklenemedi: ${msg}`);
        } else {
          setError('Dünya haritası yüklenemedi.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    const root = rootRef.current;
    const canvasNode = canvasRef.current;
    if (root && typeof ResizeObserver !== 'undefined') {
      const onResize = () => {
        if (!topoRef.current || !mapDataRef.current) return;
        const w = root.clientWidth;
        if (Math.abs(w - lastWidthRef.current) < 12) return;
        renderMap();
      };
      resizeObserverRef.current = new ResizeObserver(onResize);
      resizeObserverRef.current.observe(root);
    }

    return () => {
      cancelled = true;
      resizeObserverRef.current?.disconnect();
      resizeObserverRef.current = null;
      if (canvasNode) {
        d3.select(canvasNode).selectAll('*').remove();
      }
      zoomBehaviorRef.current = null;
    };
  }, [renderMap, mapData]);
  return (
    <div ref={rootRef} className="world-map-root">
      {error ? (
        <div className="world-map-canvas">
          <p className="world-map-error">{error}</p>
        </div>
      ) : (
        <div ref={canvasRef} className="world-map-canvas" aria-label="Dünya haritası" />
      )}

      {!error && stats ? (
        <div className="world-map-summary" aria-live="polite">
          <div className="world-map-summary-row">
            <span className="world-map-summary-ico" aria-hidden="true">
              🌍
            </span>
            <span>{fmt(stats.countryCount)} Ülke</span>
          </div>
          <div className="world-map-summary-row">
            <span className="world-map-summary-ico" aria-hidden="true">
              👨‍🎓
            </span>
            <span>{fmt(stats.totalStudents)} Öğrenci</span>
          </div>
          <div className="world-map-summary-divider" />
          <div className="world-map-summary-top">
            <span className="world-map-summary-ico" aria-hidden="true">
              <i className="fa-solid fa-trophy" />
            </span>
            <div>
              <p className="world-map-summary-label">En fazla öğrenci gelen ülke</p>
              <p className="world-map-summary-value">
                {stats.topCountry
                  ? `${stats.topCountry.flag || ''} ${stats.topCountry.name}`
                  : '—'}
              </p>
              {stats.topCountry ? (
                <p className="world-map-summary-meta">
                  {fmt(stats.topCountry.count)} öğrenci
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {!error ? (
        <div className="world-map-legend" aria-hidden="true">
          <p className="world-map-legend-title">Öğrenci Yoğunluğu</p>
          <div className="world-map-legend-row">
            <span className="world-map-legend-label">Az</span>
            <div
              className="world-map-legend-bar"
              style={{
                background: `linear-gradient(90deg,${colorScale.join(',')})`,
              }}
            />
            <span className="world-map-legend-label">Çok</span>
          </div>
        </div>
      ) : null}

      {!error && tooltip.visible ? (
        <div
          id="worldMapTip"
          className={`world-map-tip is-visible`}
          role="tooltip"
          style={{ transform: `translate(${tooltip.x}px, ${tooltip.y}px)` }}
        >
          {tooltip.mode === 'host' && tooltip.host ? (
            <>
              <div className="world-map-tip-head">
                <span className="world-map-tip-flag">{tooltip.host.flag || ''}</span>
                <span className="world-map-tip-name">{tooltip.host.name}</span>
              </div>
              <div className="world-map-tip-note">
                {tooltip.host.note ||
                  'Uluslararası öğrencilerin eğitim aldığı ülke'}
              </div>
            </>
          ) : null}
          {tooltip.mode === 'country' && tooltip.country ? (
            <>
              <div className="world-map-tip-head">
                <span className="world-map-tip-flag">
                  {tooltip.country.flag || ''}
                </span>
                <span className="world-map-tip-name">{tooltip.country.name}</span>
              </div>
              <div className="world-map-tip-count">
                {fmt(tooltip.country.count)} Öğrenci
              </div>
              <div className="world-map-tip-pct">
                {pctLabel(tooltip.country.count, tooltip.totalStudents)}
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      {loading && !error ? (
        <div className="world-map-summary" aria-live="polite">
          <div className="world-map-summary-row">
            <span>Yükleniyor…</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default WorldStudentMap;
