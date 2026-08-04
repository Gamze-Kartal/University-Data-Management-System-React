import './ChartCard.css';

function ChartCard({ title, subtitle, icon, children, className = '' }) {
  return (
    <article className={`chart-card ${className}`.trim()}>
      <header className="chart-card__header">
        <h3 className="chart-card__title">
          {icon ? <i className={icon} aria-hidden="true" /> : null}
          {title}
        </h3>
        {subtitle ? <p className="chart-card__subtitle">{subtitle}</p> : null}
      </header>
      <div className="chart-card__body">{children}</div>
    </article>
  );
}

export default ChartCard;
