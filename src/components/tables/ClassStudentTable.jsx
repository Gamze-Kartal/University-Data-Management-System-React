import { useMemo } from 'react';

function fmt(n) {
  return Number(n) === 0 ? '—' : Number(n).toLocaleString('tr-TR');
}

function emptyGroup() {
  return { e: 0, k: 0, t: 0 };
}

function ClassStudentTable({ tableData = [] }) {
  const rows = useMemo(() => {
    const byClass = new Map();

    tableData.forEach((item) => {
      if (!byClass.has(item.className)) {
        byClass.set(item.className, {
          name: item.className,
          b1: emptyGroup(),
          b2: emptyGroup(),
          uz: emptyGroup(),
        });
      }

      const row = byClass.get(item.className);
      const group = {
        e: item.maleStudentCount ?? 0,
        k: item.femaleStudentCount ?? 0,
        t: item.totalStudentCount ?? 0,
      };

      const educationType = String(item.educationTypeName ?? '').toLocaleLowerCase('tr-TR');

      if (
        educationType.includes('normal') ||
        educationType.includes('birinci')
      ) {
        row.b1 = group;
      } else if (educationType.includes('ikinci')) {
        row.b2 = group;
      } else if (
        educationType.includes('uzaktan') ||
        educationType.includes('uzak')
      ) {
        row.uz = group;
      }
    });

    return [...byClass.values()].map((row) => ({
      ...row,
      tot: {
        e: row.b1.e + row.b2.e + row.uz.e,
        k: row.b1.k + row.b2.k + row.uz.k,
        t: row.b1.t + row.b2.t + row.uz.t,
      },
    }));
  }, [tableData]);

  const foot = useMemo(
    () =>
      rows.reduce(
        (acc, row) => {
          ['b1', 'b2', 'uz', 'tot'].forEach((key) => {
            acc[key].e += row[key].e;
            acc[key].k += row[key].k;
            acc[key].t += row[key].t;
          });

          return acc;
        },
        {
          b1: emptyGroup(),
          b2: emptyGroup(),
          uz: emptyGroup(),
          tot: emptyGroup(),
        },
      ),
    [rows],
  );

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
            {rows.length === 0 ? (
              <tr>
                <td colSpan={13} style={{ textAlign: 'center', padding: 24 }}>
                  Kayıt bulunamadı.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <GroupCells g={row.b1} />
                  <GroupCells g={row.b2} />
                  <GroupCells g={row.uz} />
                  <GroupCells g={row.tot} />
                </tr>
              ))
            )}
          </tbody>

          {rows.length > 0 ? (
            <tfoot>
              <tr>
                <td>Genel Toplam</td>
                <GroupCells g={foot.b1} />
                <GroupCells g={foot.b2} />
                <GroupCells g={foot.uz} />
                <GroupCells g={foot.tot} />
              </tr>
            </tfoot>
          ) : null}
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