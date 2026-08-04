import { useLocation } from 'react-router-dom';
import { getPageMetaByPath } from '../../routes/routeConfig';
import './PageHeader.css';

function PageHeader() {
  const { pathname } = useLocation();
  const pageMeta = getPageMetaByPath(pathname);

  if (!pageMeta) {
    return null;
  }

  return (
    <>
      <h1 className="page-heading-title layout-page-header__title">
        {pageMeta.title}
      </h1>
      {pageMeta.subtitle ? (
        <p className="page-heading-description">{pageMeta.subtitle}</p>
      ) : null}
    </>
  );
}

export default PageHeader;
