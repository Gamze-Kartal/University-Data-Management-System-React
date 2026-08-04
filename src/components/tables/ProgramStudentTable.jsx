import { useMemo } from 'react';
import { PROGRAM_YEARS } from '../../data/studentDepartmentsData';

function fmt(n) {
  return Number(n).toLocaleString('tr-TR');
}

function ProgramStudentTable({ title, data }) {
  const { bodyRows, footTotals } = useMemo(() => {
    const totals = PROGRAM_YEARS.map(() => [0, 0, 0]);
    const rows = data.map((row) => {
      row.rows.forEach((yr, i) => {
        totals[i][0] += yr[0];
        totals[i][1] += yr[1];
        totals[i][2] += yr[2];
      });
      return row;
    });
    return { bodyRows: rows, footTotals: totals };
  }, [data]);

  return (
    <div className="prog-table-wrap card">
      <div className="prog-table-title">{title}</div>
      <div className="prog-table-scroll">
        <table className="prog-table">
          <thead>
            <tr>
              <th rowSpan={2} className="prog-name-col">
                Bölüm
              </th>
              {PROGRAM_YEARS.map((year) => (
                <th key={year} colSpan={3}>
                  {year}
                </th>
              ))}
            </tr>
            <tr className="sub-head">
              {PROGRAM_YEARS.map((year) => (
                <FragmentCells key={year} />
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                {row.rows.map((yr, i) => (
                  <YearCells key={`${row.name}-${i}`} erkek={yr[0]} kadin={yr[1]} total={yr[2]} />
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>TOPLAM</td>
              {footTotals.map((yr, i) => (
                <YearCells key={`foot-${i}`} erkek={yr[0]} kadin={yr[1]} total={yr[2]} />
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function FragmentCells() {
  return (
    <>
      <th>E</th>
      <th>K</th>
      <th className="col-total">T</th>
    </>
  );
}

function YearCells({ erkek, kadin, total }) {
  return (
    <>
      <td>{fmt(erkek)}</td>
      <td>{fmt(kadin)}</td>
      <td className="col-total">{fmt(total)}</td>
    </>
  );
}

export default ProgramStudentTable;
