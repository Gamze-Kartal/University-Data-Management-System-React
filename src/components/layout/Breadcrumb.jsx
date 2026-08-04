import { Link, useLocation } from 'react-router-dom';
import { getPageMetaByPath } from '../../routes/routeConfig';
import './Breadcrumb.css';

function Breadcrumb() {
  const { pathname } = useLocation();
  const pageMeta = getPageMetaByPath(pathname);

  if (!pageMeta) {
    return null;
  }

  const { breadcrumb } = pageMeta;

  return (
    <nav className="layout-breadcrumb" aria-label="Breadcrumb">
      <ol className="layout-breadcrumb__list">
        {breadcrumb.map((item, index) => {
          const isLast = index === breadcrumb.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="layout-breadcrumb__item">
              {!isLast && item.path ? (
                <Link to={item.path} className="layout-breadcrumb__link">
                  {item.label}
                </Link>
              ) : (
                <span
                  className="layout-breadcrumb__current"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}

              {!isLast ? (
                <span className="layout-breadcrumb__separator" aria-hidden="true">
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
