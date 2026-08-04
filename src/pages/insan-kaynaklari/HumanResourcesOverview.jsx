import { NavLink } from 'react-router-dom';
import { hrOverviewKpis } from '../../data/humanResourcesData';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './HumanResources.css';

/**
 * İnsan Kaynakları genel özet.
 * Kaynakta tekleşmiş overview HTML yok; akademik (akademik_kadro) + idari (insan_kaynaklari)
 * KPI değerlerinden özetlenir.
 */
function HumanResourcesOverview() {
  return (
    <div className="hr-module">
      <section className="kpi-grid">
        {hrOverviewKpis.map((kpi) => (
          <div className="kpi-card" key={kpi.id}>
            <div className="kpi-header">
              <span className="kpi-title">{kpi.title}</span>
              <div className={`kpi-icon ${kpi.iconClass}`}>
                <i className={kpi.icon} />
              </div>
            </div>
            <div className="kpi-body">
              <h3 className="kpi-value">{kpi.value}</h3>
              <div className="kpi-subtext">
                <span>{kpi.sub}</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="idari-page-intro" aria-label="İnsan Kaynakları bölümleri">
        <h2>Personel Bölümleri</h2>
        <p>
          Akademik ve idari personel dağılımlarını ilgili alt sayfalardan
          inceleyin.
        </p>
      </section>

      <section className="hr-overview-links">
        <NavLink
          to="/insan-kaynaklari/akademik"
          className="hr-overview-link"
        >
          <h3>
            <i className="fa-solid fa-user-tie icon-title" /> Akademik Personel
          </h3>
          <p>Unvan, fakülte ve cinsiyet dağılımları ile akademisyen listesi.</p>
        </NavLink>
        <NavLink to="/insan-kaynaklari/idari" className="hr-overview-link">
          <h3>
            <i className="fa-solid fa-users-gear icon-title" /> İdari Personel
          </h3>
          <p>Birim bazlı kadro özeti, grafikler ve personel detayları.</p>
        </NavLink>
      </section>
    </div>
  );
}

export default HumanResourcesOverview;
