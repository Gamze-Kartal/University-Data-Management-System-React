import './MonthlySummary.css';

const TONE_CLASS = {
  blue: 'monthly-summary__icon--blue',
  emerald: 'monthly-summary__icon--emerald',
  purple: 'monthly-summary__icon--purple',
  amber: 'monthly-summary__icon--amber',
};

function MonthlySummary({ title, subtitle, items }) {
  return (
    <section className="monthly-summary" aria-labelledby="monthly-summary-title">
      <div className="monthly-summary__card">
        <header className="monthly-summary__header">
          <h2 id="monthly-summary-title" className="monthly-summary__title">
            <i className="fa-solid fa-calendar-minus" aria-hidden="true" />
            {title}
          </h2>

          {subtitle ? (
            <p className="monthly-summary__subtitle">{subtitle}</p>
          ) : null}
        </header>

        <div className="monthly-summary__grid">
          {items.map((item) => (
            <div key={item.label} className="monthly-summary__item">
              <div
                className={`monthly-summary__icon ${
                  TONE_CLASS[item.tone] ?? TONE_CLASS.blue
                }`}
                aria-hidden="true"
              >
                <i className={item.icon} />
              </div>

              <div className="monthly-summary__details">
                <span className="monthly-summary__count">{item.value}</span>
                <span className="monthly-summary__label">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MonthlySummary;