import { Link, useLocation } from 'react-router-dom';
import { getPageMetaByPath } from '../../routes/routeConfig';
import { usePageHeaderActions } from '../../context/PageHeaderActionsContext';
import './SimpleHeader.css';

/**
 * Soft UI sayfa başlığı — UI_RULES SimpleHeader.
 * Sağ üstte sayfa aksiyonları (ör. yıl dropdown) gösterilebilir.
 */
function SimpleHeader({ name, parentName, description }) {
  const { pathname } = useLocation();
  const { actions } = usePageHeaderActions();
  const pageMeta = getPageMetaByPath(pathname);

  if (pageMeta?.showPageChrome === false) {
    return null;
  }

  if (!pageMeta && !name) {
    return null;
  }

  const title = name || pageMeta?.title || pageMeta?.name || '';
  const subtitle = description ?? pageMeta?.subtitle ?? '';
  const breadcrumb = pageMeta?.breadcrumb;

  let resolvedParent = parentName;
  if (!resolvedParent && breadcrumb?.length >= 2) {
    const parentCrumb = breadcrumb[breadcrumb.length - 2];
    if (parentCrumb?.label && parentCrumb.label !== 'Ana Sayfa') {
      resolvedParent = parentCrumb.label;
    }
  }

  return (
    <div className="header simple-header bg-default pb-6 pt-4 pt-md-5">
      <div className="simple-header__inner container-fluid">
        <div className="header-body">
          <div className="simple-header__row">
            <div className="simple-header__titles">
              {breadcrumb?.length ? (
                <nav className="simple-header__breadcrumb" aria-label="Breadcrumb">
                  <ol>
                    {breadcrumb.map((item, index) => {
                      const isLast = index === breadcrumb.length - 1;
                      return (
                        <li key={`${item.label}-${index}`}>
                          {!isLast && item.path ? (
                            <Link to={item.path}>{item.label}</Link>
                          ) : (
                            <span aria-current={isLast ? 'page' : undefined}>
                              {item.label}
                            </span>
                          )}
                          {!isLast ? <span className="sep">/</span> : null}
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              ) : resolvedParent ? (
                <p className="simple-header__parent text-white text-uppercase mb-0">
                  {resolvedParent}
                </p>
              ) : null}

              <h1 className="simple-header__title text-white mb-0">{title}</h1>
              {subtitle ? (
                <p className="simple-header__subtitle text-white mb-0">{subtitle}</p>
              ) : null}
            </div>

            {actions ? (
              <div className="simple-header__actions">{actions}</div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SimpleHeader;
