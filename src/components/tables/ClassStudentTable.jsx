import { useMemo } from 'react';
import { sinifData } from '../../data/studentClassData';

function fmt(n) {
  return n === 0 ? '—' : Number(n).toLocaleString('tr-TR');
}

function cellGroup(e, k) {
  return { e, k, t: e + k };
}

function ClassStudentTable() {
  const { rows, sums } = useMemo(() => {
    const totals = { b1e: 0, b1k: 0, b2e: 0, b2k: 0, uze: 0, uzk: 0 };
    const mapped = sinifData.map((row) => {
      totals.b1e += row.b1[0];
      totals.b1k += row.b1[1];
      totals.b2e += row.b2[0];
      totals.b2k += row.b2[1];
      totals.uze += row.uz[0];
      totals.uzk += row.uz[1];
      const te = row.b1[0] + row.b2[0] + row.uz[0];
      const tk = row.b1[1] + row.b2[1] + row.uz[1];
      return {
        name: row.name,
        b1: cellGroup(row.b1[0], row.b1[1]),
        b2: cellGroup(row.b2[0], row.b2[1]),
        uz: cellGroup(row.uz[0], row.uz[1]),
        tot: cellGroup(te, tk),
      };
    });
    return { rows: mapped, sums: totals };
  }, []);

  const foot = {
    b1: cellGroup(sums.b1e, sums.b1k),
    b2: cellGroup(sums.b2e, sums.b2k),
    uz: cellGroup(sums.uze, sums.uzk),
    tot: cellGroup(
      sums.b1e + sums.b2e + sums.uze,
      sums.b1k + sums.b2k + sums.uzk,
    ),
  };

  return (
    <div className="prog-table-wrap card">
      <div className="prog-table-title">Sınıf Bazında Öğrenci Sayıları</div>
      <div className="prog-table-scroll">
        <table className="prog-table">
          <thead>
            <tr>
              <th rowSpan={2} className="prog-name-col">
                Sınıf / Aşama
              </th>
              <th colSpan={3}>Birinci Öğretim</th>
              <th colSpan={3}>İkinci Öğretim</th>
              <th colSpan={3}>Uzaktan Eğitim</th>
              <th colSpan={3}>TOPLAM</th>
            </tr>
            <tr className="sub-head">
              <th>E</th>
              <th>K</th>
              <th className="col-total">T</th>
              <th>E</th>
              <th>K</th>
              <th className="col-total">T</th>
              <th>E</th>
              <th>K</th>
              <th className="col-total">T</th>
              <th>E</th>
              <th>K</th>
              <th className="col-total">T</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td>{row.name}</td>
                <GroupCells g={row.b1} />
                <GroupCells g={row.b2} />
                <GroupCells g={row.uz} />
                <GroupCells g={row.tot} />
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>Genel Toplam</td>
              <GroupCells g={foot.b1} />
              <GroupCells g={foot.b2} />
              <GroupCells g={foot.uz} />
              <GroupCells g={foot.tot} />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function GroupCells({ g }) {
  return (
    <>
      <td>{fmt(g.e)}</td>
      <td>{fmt(g.k)}</td>
      <td className="col-total">{fmt(g.t)}</td>
    </>
  );
}

export default ClassStudentTable;
