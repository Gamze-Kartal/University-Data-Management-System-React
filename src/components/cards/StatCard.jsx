import './StatCard.css';

const COLOR_CLASS = {
  primary: 'stat-card--primary',
  info: 'stat-card--info',
  success: 'stat-card--success',
  warning: 'stat-card--warning',
  danger: 'stat-card--danger',
  default: 'stat-card--default',
};

/**
 * Tekrar kullanılabilir özet istatistik (KPI) kartı.
 */
function StatCard({
  title,
  value,
  valueSuffix,
  icon,
  color = 'primary',
  trend,
  subtext,
}) {
  const colorClass = COLOR_CLASS[color] ?? COLOR_CLASS.primary;

  return (
    <article className={`stat-card ${colorClass}`}>
      <div className="stat-card__header">
        <span className="stat-card__title">{title}</span>
        <div className="stat-card__icon" aria-hidden="true">
          <i className={icon} />
        </div>
      </div>

      <div className="stat-card__body">
        <h3 className="stat-card__value">
          {value}
          {valueSuffix ? (
            <small className="stat-card__suffix">{valueSuffix}</small>
          ) : null}
        </h3>

        {trend ? (
          <div
            className={`stat-card__trend stat-card__trend--${trend.type}`}
          >
            <i
              className={
                trend.type === 'up'
                  ? 'fa-solid fa-arrow-trend-up'
                  : 'fa-solid fa-minus'
              }
              aria-hidden="true"
            />
            <span>{trend.label}</span>
          </div>
        ) : null}

        {subtext ? <p className="stat-card__subtext">{subtext}</p> : null}
      </div>
    </article>
  );
}

export default StatCard;
