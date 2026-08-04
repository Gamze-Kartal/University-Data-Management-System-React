import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  BOLGE_BY_PLATE,
  BOLGE_DATA,
  IL_DATA,
  TIER_COLORS,
  TIER_DEFAULT,
} from '../../data/turkeyMapData';
import './TurkeyProvinceMap.css';

const GEOJSON_URL = '/maps/turkey-cities.geojson';

const BOLGE_MAP = Object.fromEntries(BOLGE_DATA.map((b) => [b.id, b]));
const IL_TOTAL = Object.values(IL_DATA).reduce((sum, item) => sum + item.count, 0);
const BOLGE_TOTAL = BOLGE_DATA.reduce((sum, b) => sum + b.value, 0);

function plateKey(n) {
  const num = parseInt(n, 10);
  if (Number.isNaN(num)) return '';
  return num < 10 ? `0${num}` : String(num);
}

function pct(val, total) {
  return ((val / total) * 100).toFixed(1);
}

function getTierColor(tier) {
  return TIER_COLORS[tier] || TIER_DEFAULT;
}

function getBolgeColor(plate) {
  const bid = BOLGE_BY_PLATE[plate];
  return bid && BOLGE_MAP[bid] ? BOLGE_MAP[bid].color : '#ccc';
}

function measureContainer(container) {
  const w = Math.max(280, Math.floor(container.clientWidth || container.offsetWidth || 720));
  let h = Math.max(300, Math.min(560, Math.round(w * 0.52)));
  const box = container.closest('.map-box');
  if (box) {
    const boxH = box.clientHeight;
    if (boxH > 120) h = Math.max(300, Math.min(560, boxH - 28));
  }
  return { width: w, height: h };
}

async function fetchGeoJson(retries = 2) {
  const response = await fetch(GEOJSON_URL, { cache: 'no-store' });
  if (!response.ok) {
    if (retries > 0) {
      await new Promise((resolve) => {
        setTimeout(resolve, 180);
      });
      return fetchGeoJson(retries - 1);
    }
    throw new Error(`GeoJSON fetch failed: ${response.status}`);
  }

  const json = await response.json();
  if (!json?.features?.length) {
    throw new Error('GeoJSON features boş');
  }
  return json;
}

function styleProvincePath(path, fill, stroke, strokeWidth, opacity) {
  path.setAttribute('fill', fill);
  path.setAttribute('stroke', stroke);
  path.setAttribute('stroke-width', strokeWidth);
  path.setAttribute('stroke-linejoin', 'round');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('fill-rule', 'evenodd');
  path.setAttribute('opacity', opacity);
  path.style.pointerEvents = 'all';
  path.style.vectorEffect = 'non-scaling-stroke';
}

function TurkeyProvinceMap({
  mode = 'il',
  activeTier = 'all',
  activeIlPlate = null,
  activeBolgeId = null,
  onProvinceClick,
  onProvinceHover,
  onProvinceLeave,
}) {
  const containerRef = useRef(null);
  const tipRef = useRef(null);
  const svgRef = useRef(null);
  const geoDataRef = useRef(null);
  const propsRef = useRef({});
  const [error, setError] = useState(null);
  const [geoReady, setGeoReady] = useState(false);

  useEffect(() => {
    propsRef.current = {
      mode,
      activeTier,
      activeIlPlate,
      activeBolgeId,
      onProvinceClick,
      onProvinceHover,
      onProvinceLeave,
    };
  }, [
    mode,
    activeTier,
    activeIlPlate,
    activeBolgeId,
    onProvinceClick,
    onProvinceHover,
    onProvinceLeave,
  ]);

  function showTip(html, event) {
    const tip = tipRef.current;
    const container = containerRef.current;
    if (!tip || !container) return;
    tip.innerHTML = html;
    tip.style.display = 'block';
    const rect = container.getBoundingClientRect();
    tip.style.left = `${event.clientX - rect.left + 14}px`;
    tip.style.top = `${event.clientY - rect.top - 10}px`;
  }

  function hideTip() {
    const tip = tipRef.current;
    if (tip) tip.style.display = 'none';
  }

  function paintIlMap(svg) {
    const {
      activeTier: tierFilter,
      activeIlPlate: selectedPlate,
    } = propsRef.current;

    svg.querySelectorAll('path.map-province[data-plakakodu]').forEach((path) => {
      const plate = path.getAttribute('data-plakakodu');
      const info = IL_DATA[plate] || { count: 0, tier: 1 };
      const tier = String(info.tier);
      const isOn = tierFilter === 'all' || tier === tierFilter;
      const isSel = plate === selectedPlate;
      const fill = isOn ? getTierColor(info.tier) : TIER_DEFAULT;

      styleProvincePath(path, fill, '#ffffff', isSel ? '1.25' : '0.5', isOn ? '1' : '0.38');
    });

    svg.querySelectorAll('.tr-map-underlay path.map-underlay').forEach((path) => {
      const plate = path.getAttribute('data-plakakodu');
      const info = IL_DATA[plate] || { count: 0, tier: 1 };
      const tier = String(info.tier);
      const isOn = tierFilter === 'all' || tier === tierFilter;
      const fill = isOn ? getTierColor(info.tier) : TIER_DEFAULT;
      path.setAttribute('fill', fill);
      path.setAttribute('stroke', fill);
      path.setAttribute('opacity', isOn ? '1' : '0.38');
    });
  }

  function paintBolgeMap(svg) {
    const { activeBolgeId: selectedBolge } = propsRef.current;

    svg.querySelectorAll('path.map-province[data-plakakodu]').forEach((path) => {
      const plate = path.getAttribute('data-plakakodu');
      const color = getBolgeColor(plate);
      const bolgeId = BOLGE_BY_PLATE[plate];
      const dimmed = selectedBolge && selectedBolge !== bolgeId;
      styleProvincePath(path, color, '#ffffff', '0.5', dimmed ? '0.38' : '1');
    });

    svg.querySelectorAll('.tr-map-underlay path.map-underlay').forEach((path) => {
      const plate = path.getAttribute('data-plakakodu');
      const color = getBolgeColor(plate);
      const bolgeId = BOLGE_BY_PLATE[plate];
      const dimmed = selectedBolge && selectedBolge !== bolgeId;
      path.setAttribute('fill', color);
      path.setAttribute('stroke', color);
      path.setAttribute('opacity', dimmed ? '0.38' : '1');
    });
  }

  function repaintMap() {
    const svg = svgRef.current;
    if (!svg) return;
    if (propsRef.current.mode === 'bolge') {
      paintBolgeMap(svg);
    } else {
      paintIlMap(svg);
    }
  }

  function buildMap(geoData) {
    const container = containerRef.current;
    if (!container || !geoData) return null;

    container.querySelectorAll('svg.tr-map').forEach((node) => node.remove());

    const { width, height } = measureContainer(container);
    const projection = d3.geoMercator().fitExtent(
      [[8, 8], [width - 8, height - 8]],
      geoData,
    );
    const pathGen = d3.geoPath().projection(projection);

    const svg = d3.select(container)
      .append('svg')
      .attr('class', 'tr-map')
      .attr('data-map-mode', propsRef.current.mode)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet')
      .attr('role', 'img')
      .attr(
        'aria-label',
        propsRef.current.mode === 'bolge' ? 'Türkiye bölge haritası' : 'Türkiye il haritası',
      )
      .style('width', '100%')
      .style('height', '100%')
      .style('display', 'block')
      .style('overflow', 'hidden');

    const underlay = svg.append('g')
      .attr('class', 'tr-map-underlay')
      .attr('pointer-events', 'none')
      .attr('aria-hidden', 'true');

    underlay.selectAll('path')
      .data(geoData.features)
      .enter()
      .append('path')
      .attr('class', 'map-underlay')
      .attr('d', pathGen)
      .attr('data-plakakodu', (d) => plateKey(d.properties.number))
      .attr('fill', TIER_DEFAULT)
      .attr('stroke', TIER_DEFAULT)
      .attr('stroke-width', 1.25)
      .attr('stroke-linejoin', 'round')
      .attr('shape-rendering', 'geometricPrecision');

    const root = svg.append('g').attr('class', 'tr-map-land');

    root.selectAll('path.map-province')
      .data(geoData.features)
      .enter()
      .append('path')
      .attr('class', 'map-province')
      .attr('d', pathGen)
      .attr('data-plakakodu', (d) => plateKey(d.properties.number))
      .attr('data-iladi', (d) => d.properties.name || '')
      .attr('shape-rendering', 'geometricPrecision')
      .attr('fill-rule', 'evenodd')
      .style('cursor', 'pointer');

    const svgNode = svg.node();
    svgRef.current = svgNode;

    svgNode.querySelectorAll('path.map-province[data-plakakodu]').forEach((path) => {
      const plate = path.getAttribute('data-plakakodu');
      const ilAdi = path.getAttribute('data-iladi') || plate;
      const bolgeId = BOLGE_BY_PLATE[plate];
      const bolge = BOLGE_MAP[bolgeId];

      path.addEventListener('mouseenter', (event) => {
        const current = propsRef.current;
        if (current.mode === 'il') {
          const info = IL_DATA[plate] || { count: 0, tier: 1 };
          styleProvincePath(path, getTierColor(info.tier), '#1e293b', '1.4', '1');
          showTip(
            `<strong>${ilAdi}</strong><br>${info.count.toLocaleString('tr-TR')} öğrenci<br>%${pct(info.count, IL_TOTAL)}`,
            event,
          );
          current.onProvinceHover?.({
            plate,
            ilAdi,
            bolgeId,
            info,
            bolge,
            event,
          });
        } else if (bolge) {
          styleProvincePath(path, bolge.color, '#1e293b', '1.4', '1');
          showTip(
            `<strong>${bolge.name}</strong> · ${ilAdi}<br>${bolge.value.toLocaleString('tr-TR')} öğrenci<br>%${pct(bolge.value, BOLGE_TOTAL)}`,
            event,
          );
          current.onProvinceHover?.({
            plate,
            ilAdi,
            bolgeId,
            bolge,
            event,
          });
        }
      });

      path.addEventListener('mousemove', (event) => {
        const tip = tipRef.current;
        if (tip?.style.display === 'block') {
          showTip(tip.innerHTML, event);
        }
      });

      path.addEventListener('mouseleave', () => {
        hideTip();
        repaintMap();
        propsRef.current.onProvinceLeave?.({ plate, ilAdi, bolgeId, bolge });
      });

      path.addEventListener('click', () => {
        const current = propsRef.current;
        const info = IL_DATA[plate] || { count: 0, tier: 1 };
        current.onProvinceClick?.({
          plate,
          ilAdi,
          bolgeId,
          info,
          bolge,
        });
      });
    });

    repaintMap();
    return svgNode;
  }

  useEffect(() => {
    let cancelled = false;

    fetchGeoJson()
      .then((json) => {
        if (cancelled) return;
        geoDataRef.current = json;
        setGeoReady(true);
        setError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        const detail = err?.message ? String(err.message) : '';
        let msg = 'Harita yüklenemedi.';
        if (/Failed to fetch|NetworkError|Load failed/i.test(detail)) {
          msg = 'Harita verisi yüklenemedi. Sayfayı Ctrl+F5 ile yenileyin.';
        } else if (detail) {
          msg = `Harita yüklenemedi: ${detail}`;
        }
        setError(msg);
        setGeoReady(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!geoReady || !geoDataRef.current || !containerRef.current) return undefined;

    buildMap(geoDataRef.current);

    const container = containerRef.current;
    let resizeTimer;

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (geoDataRef.current) buildMap(geoDataRef.current);
      }, 180);
    };

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(handleResize)
      : null;

    observer?.observe(container);
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(resizeTimer);
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
      svgRef.current = null;
      container.querySelectorAll('svg.tr-map').forEach((node) => node.remove());
      hideTip();
    };
    // buildMap uses refs; rebuild only when geo/mode changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geoReady, mode]);

  useEffect(() => {
    repaintMap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTier, activeIlPlate, activeBolgeId, mode, geoReady]);

  if (error) {
    return (
      <div className="map-svg-wrap turkey-map-wrap">
        <p className="map-error">{error}</p>
      </div>
    );
  }

  return (
    <div className="map-svg-wrap turkey-map-wrap">
      <div ref={containerRef} className="map-svg-host" style={{ width: '100%', height: '100%' }} />
      <div ref={tipRef} className="map-floating-tip" />
    </div>
  );
}

export default TurkeyProvinceMap;
