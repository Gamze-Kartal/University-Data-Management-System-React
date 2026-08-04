function StudentKpiArticle({
  label,
  value,
  valueSuffix,
  icon,
  iconTone,
  iconText,
  sub,
  dataKpi,
}) {
  return (
    <article className="kpi" data-kpi={dataKpi || undefined}>
      <div className="kpi-top">
        <p className="kpi-label">{label}</p>
        <span className={`kpi-icon kpi-icon--${iconTone}`}>
          {iconText != null ? iconText : <i className={icon} />}
        </span>
      </div>
      <p className="kpi-value">
        {value}
        {valueSuffix ? <small> {valueSuffix}</small> : null}
      </p>
      <p className="kpi-sub">{sub}</p>
    </article>
  );
}

export default StudentKpiArticle;
