import { useCallback, useMemo, useState } from 'react';

const DEFAULT_PAGE_SIZE = 8;

const SORT_COLUMNS = [
  { key: 'country', label: 'Ülke', className: 'is-sortable' },
  { key: 'male', label: 'Erkek', className: 'is-sortable num' },
  { key: 'female', label: 'Kadın', className: 'is-sortable num' },
  { key: 'total', label: 'Toplam', className: 'is-sortable num' },
];

function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

// API'den gelen anahtarları tablonun anladığı kısa anahtarlara çeviriyoruz
function normalizeRow(row) {
  const male = Number(row.maleStudentCount) || 0;
  const female = Number(row.femaleStudentCount) || 0;
  const total = Number(row.totalStudentCount) || (male + female);
  return {
    country: row.countryName || '',
    flag: row.flag || '', // API'de bayrak yoksa boş kalır, tasarım bozulmaz
    iso2: row.iso2 || '',
    male,
    female,
    total,
  };
}

function buildPageWindow(page, pageCount, windowSize = 5) {
  let start = Math.max(1, page - Math.floor(windowSize / 2));
  let end = Math.min(pageCount, start + windowSize - 1);
  start = Math.max(1, end - windowSize + 1);
  return { start, end };
}

// Dışarıdan tableData prop'unu alıyoruz
function UlusCountryTable({ tableData = [] }) {
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('total');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);

  // Parent (ana sayfa) üzerinden gelen veriyi tabloya uyarlıyoruz
  const rows = useMemo(() => {
    if (!Array.isArray(tableData)) return [];
    return tableData.map(normalizeRow);
  }, [tableData]);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr');
    const dir = sortDir === 'asc' ? 1 : -1;

    const list = rows.filter((r) => {
      if (!q) return true;
      return String(r.country).toLocaleLowerCase('tr').includes(q);
    });

    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'string') {
        return av.localeCompare(bv, 'tr', { sensitivity: 'base' }) * dir;
      }
      return (av - bv) * dir;
    });
  }, [rows, query, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount);

  const pageRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const handleSort = useCallback(
    (key) => {
      if (sortKey === key) {
        setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortKey(key);
        setSortDir(key === 'country' ? 'asc' : 'desc');
      }
      setPage(1);
    },
    [sortKey]
  );

  const handleSearch = useCallback((value) => {
    setQuery(value);
    setPage(1);
  }, []);

  const sortIcon = (key) => {
    if (sortKey !== key) return '⇅';
    return sortDir === 'asc' ? '↑' : '↓';
  };

  const sortClass = (key) => {
    const classes = ['is-sortable'];
    if (SORT_COLUMNS.find((c) => c.key === key)?.className.includes('num')) {
      classes.push('num');
    }
    if (sortKey === key) {
      classes.push('is-sorted', sortDir === 'asc' ? 'is-asc' : 'is-desc');
    }
    return classes.join(' ');
  };

  const { start: winStart, end: winEnd } = buildPageWindow(safePage, pageCount);
  const pageNumbers = [];
  for (let i = winStart; i <= winEnd; i += 1) pageNumbers.push(i);

  return (
    <div className="ulus-country-panel">
      <div className="ulus-country-panel-head">
        <div className="ulus-country-panel-titles">
          <h3>Ülkelere Göre Öğrenci Dağılımı</h3>
          <p>Uluslararası öğrencilerin ülkelere göre dağılımı</p>
        </div>
        <div className="ulus-country-panel-tools">
          <div className="ulus-table-search">
            <label className="ulus-table-search-label" htmlFor="ulusCountrySearch">
              <span className="ulus-table-search-ico" aria-hidden="true">
                ⌕
              </span>
              <input
                id="ulusCountrySearch"
                type="search"
                className="ulus-table-search-input"
                placeholder="Ülke ara..."
                autoComplete="off"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="ulus-country-table-scroll">
        <table className="ulus-country-table">
          <thead>
            <tr>
              {SORT_COLUMNS.map((col) => (
                <th
                  key={col.key}
                  data-sort={col.key}
                  className={sortClass(col.key)}
                  onClick={() => handleSort(col.key)}
                >
                  <span>{col.label}</span>
                  <span className="sort-ico" aria-hidden="true">
                    {sortIcon(col.key)}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr className="ulus-country-empty">
                <td colSpan={4}>Eşleşen ülke bulunamadı.</td>
              </tr>
            ) : (
              pageRows.map((r, i) => (
                <tr key={r.iso2 || r.country || i}>
                  <td>
                    <span className="ulus-country-name">
                      {r.flag ? (
                        <span className="ulus-country-flag">{r.flag}</span>
                      ) : null}
                      <span>{r.country}</span>
                    </span>
                  </td>
                  <td className="num">{fmt(r.male)}</td>
                  <td className="num">{fmt(r.female)}</td>
                  <td className="num">
                    <span className="ulus-total-badge">{fmt(r.total)}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > 0 ? (
        <nav
          className="ulus-table-pagination"
          role="navigation"
          aria-label="Tablo sayfalama"
        >
          <button
            type="button"
            className="ulus-page-btn"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ‹ Önceki
          </button>

          {winStart > 1 ? (
            <>
              <button
                type="button"
                className="ulus-page-num"
                onClick={() => setPage(1)}
              >
                1
              </button>
              {winStart > 2 ? (
                <span className="ulus-page-ellipsis">…</span>
              ) : null}
            </>
          ) : null}

          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              className={`ulus-page-num${n === safePage ? ' is-active' : ''}`}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}

          {winEnd < pageCount ? (
            <>
              {winEnd < pageCount - 1 ? (
                <span className="ulus-page-ellipsis">…</span>
              ) : null}
              <button
                type="button"
                className="ulus-page-num"
                onClick={() => setPage(pageCount)}
              >
                {pageCount}
              </button>
            </>
          ) : null}

          <button
            type="button"
            className="ulus-page-btn"
            disabled={safePage >= pageCount}
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
          >
            Sonraki ›
          </button>
        </nav>
      ) : null}
    </div>
  );
}

export default UlusCountryTable;